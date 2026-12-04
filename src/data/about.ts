import { media } from "./site";

export const aboutIntro = {
  heading: 'The go to name for  your <span style="color:red">Home Improvement</span> Needs',
  left: [
    "<p>Founded in 1968, Three Sinha, a household name in Sri Lanka, has an impressive 60-years legacy of partnership with our customers, solving their toughest problems in the construction industry. We are proud of our reputation as a solution provider and as an innovator in the market. Our corporate culture is based on dedication, respect, and continuous improvement. We have ventured into diverse areas in the construction industry such as Steel Building and Roofing, Roller Doors and Roller Shutters, Steel and Aluminum Fabrications, Stainless Steel Railings, etc. At Three Sinha, we have a clear vision for the future and understand how to react to the ever changing environment. Our goal is to provide customers with the most convenient and effective source of basic, high-quality pre-engineered and pre-fabricated steel buildings and related construction products. We develop or acquire relevant information, engineering know-how, state-of-the-art manufacturing techniques, and delivery systems continuously. Our Success is measured by how well we satisfy our customers’ requirements and their success.</p>",
    "<p>We are committed to remaining accessible and responsive to them. In order to be better prepared to serve our customers, Three Sinha is investing in its employees, internal processes, tools, and business systems. We are strengthening our existing core competencies as well as investing in the development of new capabilities to meet the increasing demand of our customers.</p>",
  ],
  image: media("2020/11/ThreeSinhaMD-1920x1280.jpg"),
  right:
    "<p>Three Sinha strives to be recognized as an employer of choice and has established programs designed to attract and retain a highly skilled and motivated workforce. Our people are our greatest asset. We are working as hard as we can to give you the highest quality products, the best value for your money, the most convenient way to shop, and the strongest security possible. Buy your construction requirement from Three Sinha. It is the right choice.</p>",
};

export const visionMission = [
  {
    title: "Our Vision",
    text: "Three Sinha Group is committed to providing with continuously improved means, strategies and products that will help to improve the net worth in business accomplishments, enhance family security and help to create prosperity to the lives of our patrons, whilst enjoying ourselves in the process.",
  },
  {
    title: "Our Mission",
    text: "Three Sinha Group constantly strives hard to be the most creative and sustainable solution provider in our lines of business. We are engaged in steel buildings and roofing, roller doors and roller shutters, steel and aluminum fabrications and stainless steel railings in the construction industry.",
  },
];

export interface Testimonial {
  text: string;
  name: string;
  job: string;
}

/** Three columns, same order as the live page (the first column also holds the heading) */
export const testimonialColumns: Testimonial[][] = [
  [
    {
      text: "The ThreeSinha Folding Door is best in quality and extremely easy to operate. They have provided us with the required technical support whenever needed. ThreeSinha industries gave us the best solution for our Folding Doore requirement. I strongly recommend ThreeSinha to anyone.",
      name: "Asantha Karunarathne",
      job: "Senior Manager- Merchandising <br/> Singer (Sri Lanka) PLC",
    },
  ],
  [
    {
      text: "We have been dealing with the ThreeSinha Group for the last 10 years and have recognized them as a trusted business partner. We have purchased various products and services offered by ThreeSinha and we are highly satisfied of the quality, durability and reliability.",
      name: "Dr. D.K. Rajapaksa",
      job: "Chairman <br/> D. Samson Industries",
    },
    {
      text: "ThreeSinha Folding Door is best in quality and extremely easy to operate. Also, ThreeSinha have provided us with the required technical support whenever needed. I strongly recommend ThreeSinha to anyone.",
      name: "Hussain Sadiq",
      job: "Deputy Managing Director <br/> Hameedia",
    },
  ],
  [
    {
      text: "ThreeSinha Industries ia the leading company for roller doors in the Sri Lankan market. ThreeSinha has good customer satisfaction and many Sri Lankan households, companies, apartments and corporates use their products. I have no hesitation in recommending ThreeSinha to my clients.",
      name: "Ashani Goonewardena Elwalagedara",
      job: "Interior Designer <br/> ON Design",
    },
    {
      text: "For over a decade Hanco Constructions has been working closely with ThreeSinha in various projects and events. ThreeSinha provides high-quality Roller Doors alongside other products, as well as professionaly done services. Their business credibility and work ethic are commendable.",
      name: "Managing Director",
      job: "Hanco Constructions (PVT) LTD",
    },
  ],
];

/** YouTube channel shown on the About page (was the Smash Balloon YouTube Feed plugin) */
export const youtubeChannel = {
  id: "UClnUoWzFoRQ3t4IVioWD_OQ",
  url: "https://www.youtube.com/channel/UClnUoWzFoRQ3t4IVioWD_OQ/",
  /** used if the channel feed cannot be fetched during the build */
  fallbackVideos: [
    "iTTmG2-p7Y8",
    "QwZn6rgsthY",
    "96nKo8haV5I",
    "yGeQIa8a6Ic",
    "kNYoFdScx-A",
    "Fe_y9ruIMKY",
    "XOxNo7F6_b8",
    "9vh1l3F8j5g",
    "OJXyJY2lS3c",
  ],
};
