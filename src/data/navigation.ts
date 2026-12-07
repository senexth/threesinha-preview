/** Main navigation, copied from the live WordPress menu. Internal links are site-relative. */
export interface NavItem { label: string; href: string; children?: NavItem[] }

export const mainNav: NavItem[] = [
  {
    "label": "Home",
    "href": "/"
  },
  {
    "label": "About",
    "href": "/about/"
  },
  {
    "label": "Our Companies",
    "href": "#",
    "children": [
      {
        "label": "Iklo Industries",
        "href": "https://www.iklo.lk/"
      },
      {
        "label": "Three Sinha Glass & Aluminium",
        "href": "https://threesinhaglass.lk/"
      },
      {
        "label": "Three Sinha Agromac",
        "href": "https://www.threesinhaagromac.lk/"
      }
    ]
  },
  {
    "label": "Products",
    "href": "#",
    "children": [
      {
        "label": "Roller Doors",
        "href": "#",
        "children": [
          {
            "label": "Roller Doors",
            "href": "/products/roller-doors/"
          },
          {
            "label": "Wooden Finish",
            "href": "/products/wooden-finish-roller-doors/"
          },
          {
            "label": "Polycarbanate roller door",
            "href": "/products/polly-carbonate-doors/"
          },
          {
            "label": "Grill Roller Doors",
            "href": "/products/grill-roller-doors/"
          },
          {
            "label": "Aluminium Ventilation Roller Door",
            "href": "/products/polycarbonate-ventilation-roller-door/"
          }
        ]
      },
      {
        "label": "Shutters",
        "href": "#",
        "children": [
          {
            "label": "Roller Shutters",
            "href": "/products/roller-shutters/"
          },
          {
            "label": "Window Shutters",
            "href": "/products/window-shutters-with-turbular-motor/"
          },
          {
            "label": "Fire Proof Doors & Shutters",
            "href": "/products/fire-proof-doors-and-shutters/"
          }
        ]
      },
      {
        "label": "Gates",
        "href": "#",
        "children": [
          {
            "label": "Sliding Gate & Motor",
            "href": "/products/sliding-gates/"
          },
          {
            "label": "Swing Gate & Motor",
            "href": "/products/swing-gates/"
          },
          {
            "label": "Wicket Gates",
            "href": "/products/wicket-gates/"
          },
          {
            "label": "Overhead Door",
            "href": "/products/overhead-door/"
          },
          {
            "label": "Folding Door",
            "href": "/products/folding-doors/"
          },
          {
            "label": "Retractable Gate",
            "href": "/products/retractable-gates/"
          },
          {
            "label": "Automatic Barrier & Parking Access",
            "href": "/products/automatic-barriers-parking-access-control-systems/"
          },
          {
            "label": "Turnstile Systems",
            "href": "/products/turnstile-systems/"
          }
        ]
      },
      {
        "label": "Other Products",
        "href": "#",
        "children": [
          {
            "label": "Roof & Canopy",
            "href": "/products/canopies/"
          },
          {
            "label": "Stainless Steel Products",
            "href": "/products/stainless-steel-pantry-cupboard-and-railings/"
          },
          {
            "label": "Video Door Phones & Electric Door Locks",
            "href": "/products/video-phone-doors-electric-door-locks/"
          },
          {
            "label": "Stores Racking System",
            "href": "/products/stores-racking-system/"
          },
          {
            "label": "Auto Sliding Door",
            "href": "/products/auto-sliding-door/"
          },
          {
            "label": "Stainless Steel Railing",
            "href": "/products/stainless-steel-pantry-cupboard-and-railings/"
          },
          {
            "label": "Tempered Glass and Shower Cubicle",
            "href": "#"
          }
        ]
      },
      {
        "label": "Heavy Steel Fabrications  & Fuel Storage  Products",
        "href": "#",
        "children": [
          {
            "label": "GI Duct Line & Silo",
            "href": "/products/gi-duct-line/"
          },
          {
            "label": "Fuel Tank",
            "href": "/products/diesel-tank/"
          },
          {
            "label": "Fuel Pump",
            "href": "/products/fuel-pump/"
          }
        ]
      },
      {
        "label": "Agriculture Products",
        "href": "#",
        "children": [
          {
            "label": "Two-Wheel Tractors",
            "href": "/products/two-wheel-tractors/"
          },
          {
            "label": "Tractor Bowsers",
            "href": "/products/tractor-bowsers/"
          },
          {
            "label": "Rotor Slashers​",
            "href": "/products/rotor-slashers/"
          },
          {
            "label": "Two Wheel Tractor Trailers",
            "href": "/products/two-wheel-tractor-trailers/"
          },
          {
            "label": "Four Wheel Tractor Trailers",
            "href": "/products/four-wheel-tractor-trailers/"
          }
        ]
      },
      {
        "label": "Sport Ground machines & Equipments",
        "href": "#",
        "children": [
          {
            "label": "Gang Mowers",
            "href": "/products/gang-mowers/"
          },
          {
            "label": "Manual Hand Push Pull Rollers",
            "href": "/products/manual-hand-push-pull-rollers/"
          },
          {
            "label": "Pitch Roller Machines for Cricket Grounds",
            "href": "/products/pitch-roller-machines-for-cricket-grounds/"
          },
          {
            "label": "Cricket Ground Supper Sopper",
            "href": "/products/cricket-ground-supper-sopper/"
          }
        ]
      },
      {
        "label": "Industrial, Medical & Safety Doors",
        "href": "#",
        "children": [
          {
            "label": "Fire Door",
            "href": "/fire-door-4/"
          },
          {
            "label": "Clean Room Door",
            "href": "/clean-room-doors/"
          },
          {
            "label": "Operating Theatre Door",
            "href": "/operating-theatre-door/"
          }
        ]
      },
      {
        "label": "Other",
        "href": "#",
        "children": [
          {
            "label": "Three Sinha Smart Gate App",
            "href": "/products/three-sinha-smart-gate-mobile-app/"
          },
          {
            "label": "Brochures",
            "href": "/brochure/"
          },
          {
            "label": "Roller Door Colors",
            "href": "/products/roller-door-color/"
          },
          {
            "label": "Online Visualizer",
            "href": "/online-visualizer/index.html"
          },
          {
            "label": "Weathering Steel",
            "href": "/products/weathering-steel/"
          },
          {
            "label": "PVC High Speed Doors",
            "href": "/products/pvc-high-speed-doors/"
          },
          {
            "label": "Manual Scoreboards",
            "href": "/products/manual-scroeboards/"
          },
          {
            "label": "Cricket Practice Net Cages",
            "href": "/products/cricket-practice-net-cages/"
          },
          {
            "label": "Trolleys & Carts",
            "href": "/products/trolleys-carts/"
          }
        ]
      },
      {
        "label": "Tempered Glass & Shower Cubicles",
        "href": "#",
        "children": [
          {
            "label": "Auto Swing Door",
            "href": "/products/auto-swing-door/"
          },
          {
            "label": "Tempered Glass Roof",
            "href": "/products/tempered-glass-roof/"
          },
          {
            "label": "Tempered Glass Stacking Doors (Frameless)",
            "href": "/products/tempered-glass-stacking-doors-frameless/"
          },
          {
            "label": "Tempered Glass Folding Doors (Frameless)",
            "href": "/products/tempered-glass-folding-doors-frameless/"
          },
          {
            "label": "Tempered Glass Hand Railings",
            "href": "/products/tempered-glass-hand-railings/"
          },
          {
            "label": "Tempered Glass Flooring",
            "href": "/products/tempered-glass-flooring/"
          },
          {
            "label": "Tempered Glass Curtain Wall",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Wall Cladding",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Aluminium Curtain Wall",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Automatic Sensor Door",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Tempered Glass Sliding Doors",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Tempered Glass Folding Doors",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Aluminium Folding Doors & Windows",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Aluminium Sliding Doors & Windows",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Tempered Glass Handrails",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          },
          {
            "label": "Tempered Glass Canopies",
            "href": "/products/tempered-glass-and-shower-cubicles/"
          }
        ]
      }
    ]
  },
  {
    "label": "Awards",
    "href": "/awards/"
  },
  {
    "label": "Announcements",
    "href": "#",
    "children": [
      {
        "label": "Blog",
        "href": "/blogs/"
      },
      {
        "label": "Events",
        "href": "/events/"
      },
      {
        "label": "Promotions",
        "href": "/promotions/"
      },
      {
        "label": "Careers",
        "href": "/careers/"
      }
    ]
  },
  {
    "label": "Contact",
    "href": "/contact-us/",
    "children": [
      {
        "label": "Branch Network",
        "href": "/branch-network/"
      },
      {
        "label": "Sales Inquiry",
        "href": "/contact-us/"
      },
      {
        "label": "After Sales Inquiry",
        "href": "/after-sales/"
      },
      {
        "label": "Managing Director",
        "href": "/complaints-and-suggestions/"
      },
      {
        "label": "24/7 Live Tracking & Monitoring",
        "href": "/24-7-live-tracking-monitoring/"
      }
    ]
  },
  {
    "label": "Warranty",
    "href": "https://portal.threesinha.lk/claim"
  }
];
