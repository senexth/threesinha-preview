// Runs in the browser (dev server /__receive page) on pages proxied from https://threesinha.lk.
// Loads each product page in a hidden iframe, snapshots the content markup
// and the computed styles at desktop / tablet / mobile widths.
window.__extract = async function (urls, opts = {}) {
  const WIDTHS = { d: 1440, t: 1024, m: 390 };
  const BOX = ["display","width","max-width","min-height","padding-top","padding-right","padding-bottom","padding-left","margin-top","margin-right","margin-bottom","margin-left","background-color","background-image","background-size","background-position","background-repeat","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","border-top-color","border-right-color","border-bottom-color","border-left-color","border-top-left-radius","border-top-right-radius","border-bottom-left-radius","border-bottom-right-radius","box-shadow","flex-direction","flex-wrap","justify-content","align-items","align-content","align-self","flex-grow","flex-shrink","flex-basis","row-gap","column-gap","order","position","top","right","bottom","left","z-index","overflow","transform","object-fit","vertical-align","list-style-type","float","clear","column-count"];
  const TEXT = ["font-family","font-size","font-weight","line-height","color","text-transform","letter-spacing","text-decoration-line","font-style","text-align","word-spacing","white-space"];
  const INHERITED = new Set(TEXT.concat(["list-style-type"]));
  const DEFAULTS = { "display": null, "padding-top":"0px","padding-right":"0px","padding-bottom":"0px","padding-left":"0px","margin-top":"0px","margin-right":"0px","margin-bottom":"0px","margin-left":"0px","background-color":"rgba(0, 0, 0, 0)","background-image":"none","border-top-width":"0px","border-right-width":"0px","border-bottom-width":"0px","border-left-width":"0px","border-top-style":"none","border-right-style":"none","border-bottom-style":"none","border-left-style":"none","border-top-left-radius":"0px","border-top-right-radius":"0px","border-bottom-left-radius":"0px","border-bottom-right-radius":"0px","box-shadow":"none","max-width":"none","min-height":"0px","position":"static","top":"auto","right":"auto","bottom":"auto","left":"auto","z-index":"auto","overflow":"visible","transform":"none","object-fit":"fill","float":"none","clear":"none","column-count":"auto","flex-grow":"0","flex-shrink":"1","flex-basis":"auto","order":"0","align-self":"auto","row-gap":"normal","column-gap":"normal" };
  const KEEP_ATTR = new Set(["href","src","srcset","sizes","alt","width","height","target","rel","title","viewbox","d","fill","xmlns","points","cx","cy","r","x","y","transform","aria-hidden","aria-label","role","data-elementor-open-lightbox","colspan","rowspan"]);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = document.createElement("iframe");
  frame.style.cssText = "position:fixed;left:-20000px;top:0;height:1200px;border:0;";
  document.body.appendChild(frame);

  const results = [];
  for (const url of urls) {
    try {
      frame.style.width = WIDTHS.d + "px";
      await new Promise((res) => { frame.onload = res; frame.src = url; });
      await sleep(opts.wait ?? 1500);
      const doc = frame.contentDocument;
      const win = frame.contentWindow;
      // show animated (scroll-triggered) elements in their final state
      doc.querySelectorAll(".elementor-invisible").forEach((e) => e.classList.remove("elementor-invisible"));
      doc.querySelectorAll(".animated").forEach((e) => (e.style.animation = "none"));
      doc.querySelectorAll("img[loading=lazy]").forEach((i) => i.removeAttribute("loading"));
      // optional page-specific changes before measuring (e.g. fill in content loaded by AJAX)
      if (opts.prepare) await opts.prepare(doc, win);

      const root = doc.querySelector("#content .ast-container") || doc.querySelector("#content");
      const els = [root, ...root.querySelectorAll("*")].filter((e) => !["SCRIPT","NOSCRIPT","STYLE","LINK","BR"].includes(e.tagName) && !e.closest("svg *"));
      const idx = new Map(els.map((e, i) => [e, i]));

      const read = () => {
        const out = {};
        els.forEach((e, i) => {
          const c = win.getComputedStyle(e);
          const p = e.parentElement && idx.has(e.parentElement) ? win.getComputedStyle(e.parentElement) : null;
          const o = {};
          if (c.display === "none") { out[i] = { display: "none" }; return; }
          for (const k of BOX) {
            const v = c.getPropertyValue(k);
            if (k === "width") continue;
            if (DEFAULTS[k] !== undefined && DEFAULTS[k] === v) continue;
            o[k] = v;
          }
          for (const k of TEXT) {
            const v = c.getPropertyValue(k);
            if (p && INHERITED.has(k) && p.getPropertyValue(k) === v) continue;
            o[k] = v;
          }
          // width: only when it differs from the parent's content box, stored as % of it
          const r = e.getBoundingClientRect();
          if (p && e.parentElement) {
            const pr = e.parentElement.getBoundingClientRect();
            const pw = pr.width - parseFloat(p.paddingLeft) - parseFloat(p.paddingRight) - parseFloat(p.borderLeftWidth) - parseFloat(p.borderRightWidth);
            const isReplaced = ["IMG","IFRAME","VIDEO","svg"].includes(e.tagName);
            if (pw > 0 && (isReplaced || Math.abs(r.width - pw) > 1 || /flex|inline/.test(c.display))) {
              o.__w = +(r.width / pw * 100).toFixed(3);
              o.__wpx = Math.round(r.width * 100) / 100;
            }
          }
          const empty = !e.children.length && !e.textContent.trim();
          if (e.tagName === "svg" || e.tagName === "IMG" || e.tagName === "IFRAME" || (empty && r.height > 0)) o.__h = Math.round(r.height * 100) / 100;
          if (/grid/.test(c.display)) o.__cols = c.gridTemplateColumns.split(" ").filter(Boolean).length;
          // a fixed height set by CSS (the box changes size when its height is "auto")
          if (opts.fixedHeights && !empty && !/^inline$/.test(c.display) && !["IMG","IFRAME","VIDEO","svg"].includes(e.tagName)) {
            const before = e.style.getPropertyValue("height"), prio = e.style.getPropertyPriority("height");
            e.style.setProperty("height", "auto", "important");
            const auto = e.getBoundingClientRect().height;
            e.style.setProperty("height", before, prio);
            if (Math.abs(auto - r.height) > 0.5) o.__hfix = Math.round(r.height * 100) / 100;
          }
          out[i] = o;
        });
        return out;
      };

      const styles = {};
      for (const [bp, w] of Object.entries(WIDTHS)) {
        frame.style.width = w + "px";
        await sleep(400);
        styles[bp] = read();
      }

      // clean markup with node numbers
      const clone = root.cloneNode(true);
      const cloneEls = [clone, ...clone.querySelectorAll("*")].filter((e) => !["SCRIPT","NOSCRIPT","STYLE","LINK","BR"].includes(e.tagName) && !e.closest("svg *"));
      clone.querySelectorAll("script,noscript,style,link").forEach((e) => e.remove());
      cloneEls.forEach((e, i) => {
        const isSvgChild = e.closest && e.closest("svg") && e.tagName !== "svg";
        for (const a of [...e.attributes]) {
          const n = a.name.toLowerCase();
          if (n === "class" && opts.keepClass) continue;
          if (n === "class" && /\bfa[srb]?\b|fa-/.test(a.value)) { e.setAttribute("class", a.value.split(/\s+/).filter((c) => /^fa[srb]?$|^fa-/.test(c)).join(" ")); continue; }
          if (n === "data-src" && e.tagName === "IMG" && !e.getAttribute("src")) { e.setAttribute("src", a.value); }
          if (!KEEP_ATTR.has(n) && !(opts.keepAttrs || []).includes(n) && !(isSvgChild)) e.removeAttribute(a.name);
        }
        if (!isSvgChild) e.setAttribute("data-n", String(i));
      });

      results.push({
        url,
        title: doc.title,
        description: doc.querySelector('meta[name="description"]')?.content || doc.querySelector('meta[property="og:description"]')?.content || "",
        ogImage: doc.querySelector('meta[property="og:image"]')?.content || "",
        html: clone.outerHTML,
        styles,
      });
    } catch (err) {
      results.push({ url, error: String(err) });
    }
    if (opts.onProgress) opts.onProgress(results.length, urls.length);
  }
  frame.remove();
  return results;
};

// Shrinks one result: drops irrelevant props, keeps only tablet/mobile differences.
window.__compact = function (r) {
  const prune = (o, parentDisplay) => {
    if (!o || o.display === 'none') return o;
    const out = {};
    const flex = /flex|grid/.test(o.display || '');
    const pflex = /flex|grid/.test(parentDisplay || '');
    for (const [k, v] of Object.entries(o)) {
      if (k.startsWith('background-') && k !== 'background-color' && k !== 'background-image' && (o['background-image'] || 'none') === 'none') continue;
      const side = k.match(/^border-(top|right|bottom|left)-(style|color)$/);
      if (side && (o['border-' + side[1] + '-width'] || '0px') === '0px') continue;
      if (['flex-direction','flex-wrap','justify-content','align-items','align-content','row-gap','column-gap'].includes(k) && !flex) continue;
      if (['flex-grow','flex-shrink','flex-basis','align-self','order'].includes(k) && !pflex) continue;
      if (['top','right','bottom','left'].includes(k) && (o.position || 'static') === 'static') continue;
      if (k === 'vertical-align' && v === 'baseline') continue;
      if (k === 'list-style-type' && v === 'disc' && !/^(ul|ol|li)$/i.test(o.__tag || '')) continue;
      if (['justify-content','align-items','align-content'].includes(k) && v === 'normal') continue;
      if (k === 'flex-direction' && v === 'row') continue;
      if (k === 'flex-wrap' && v === 'nowrap') continue;
      if (k === 'background-repeat' && v === 'repeat') continue;
      if (k === 'background-position' && v === '0% 0%') continue;
      if (k === 'background-size' && v === 'auto') continue;
      out[k] = v;
    }
    return out;
  };
  const doc = new DOMParser().parseFromString(r.html, 'text/html');
  const parentOf = {};
  const tagOf = {};
  doc.querySelectorAll('[data-n]').forEach(e => { tagOf[e.dataset.n] = e.tagName.toLowerCase(); const p = e.parentElement && e.parentElement.closest('[data-n]'); parentOf[e.dataset.n] = p ? p.dataset.n : null; });
  const S = {};
  for (const bp of ['d','t','m']) {
    S[bp] = {};
    for (const [n, o] of Object.entries(r.styles[bp])) {
      o.__tag = tagOf[n];
      const pd = parentOf[n] != null ? (r.styles[bp][parentOf[n]] || {}).display : null;
      const c = prune(o, pd); delete c.__tag; S[bp][n] = c;
    }
  }
  for (const bp of ['t','m']) {
    for (const n of Object.keys(S[bp])) {
      const d = S.d[n] || {}, x = S[bp][n], diff = {};
      for (const [k, v] of Object.entries(x)) if (d[k] !== v) diff[k] = v;
      for (const k of Object.keys(d)) if (!(k in x)) diff[k] = null;
      if (Object.keys(diff).length) S[bp][n] = diff; else delete S[bp][n];
    }
  }
  return { url: r.url, title: r.title, description: r.description, ogImage: r.ogImage, html: r.html.replace(/\s+/g, ' ').replace(/> </g, '><'), styles: S };
};

// Compares a live page (through /__proxy) with our page, element by element.
// Returns the content height of both and the elements whose size differs.
window.__cmp = async (path, W, limit = 15) => {
  const load = async (src) => {
    const f = document.createElement("iframe");
    f.style.cssText = `position:fixed;left:-20000px;top:0;height:1200px;border:0;width:${W}px`;
    document.body.appendChild(f);
    await new Promise((r) => { f.onload = r; f.src = src; });
    await new Promise((r) => setTimeout(r, 2000));
    return f;
  };
  const fl = await load("/__proxy?u=" + encodeURIComponent("https://threesinha.lk" + path));
  const dl = fl.contentDocument;
  dl.querySelectorAll(".elementor-invisible").forEach((e) => e.classList.remove("elementor-invisible"));
  dl.querySelectorAll(".animated").forEach((e) => (e.style.animation = "none"));
  dl.querySelectorAll("img[loading=lazy]").forEach((i) => i.removeAttribute("loading"));
  await new Promise((r) => setTimeout(r, 1000));
  const root = dl.querySelector("#content .ast-container") || dl.querySelector("#content");
  const els = [root, ...root.querySelectorAll("*")].filter((e) => !["SCRIPT","NOSCRIPT","STYLE","LINK","BR"].includes(e.tagName) && !e.closest("svg *"));
  const R = root.getBoundingClientRect();
  const live = {};
  els.forEach((e, i) => { const b = e.getBoundingClientRect(); live[i] = [Math.round(b.top - R.top), Math.round(b.height), Math.round(b.width), e.tagName.toLowerCase(), String(e.className || "").slice(0, 40)]; });
  const fo = await load(path);
  const dd = fo.contentDocument;
  const R2 = dd.querySelector(".ip .n0").getBoundingClientRect();
  const loc = {};
  dd.querySelectorAll(".ip [class]").forEach((e) => {
    const m = (e.getAttribute("class") || "").match(/(?:^| )n(\d+)/);
    if (!m) return;
    const b = e.getBoundingClientRect();
    loc[m[1]] = [Math.round(b.top - R2.top), Math.round(b.height), Math.round(b.width)];
  });
  const hLive = Math.round(R.height), hOurs = Math.round(dd.querySelector(".ip").getBoundingClientRect().height);
  fl.remove(); fo.remove();
  const out = [];
  for (const n of Object.keys(live)) {
    const a = live[n], b = loc[n];
    if (!b) continue;
    if (Math.abs(a[1] - b[1]) > 3 || Math.abs(a[2] - b[2]) > 3) out.push(`${n} ${a[3]}.${a[4]} live ${a[0]}/${a[1]}/${a[2]} ours ${b[0]}/${b[1]}/${b[2]}`);
  }
  return [`H live ${hLive} ours ${hOurs}`, ...out.slice(0, limit)].join("\n");
};
