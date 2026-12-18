import ecommerce from "../assets/ecommerce.png";
import sundown from "../assets/Sundown-studios.png";
import duo from "../assets/Duo.png";
import twoGood from "../assets/TooGood.png";

export const PROFILE = {
  name: "Samrudh M",
  firstName: "Samrudh",
  role: "Front-End Developer",
  location: "Bengaluru, India",
  tagline:
    "I turn Figma designs into pixel-perfect, animated web experiences — built with React, JavaScript and modern CSS, and wired to real APIs.",
};

export const ABOUT = {
  statement:
    "I care about the details — the spacing, the easing, the moment a page comes alive. I build interfaces that match the design exactly and feel great to use.",
  paragraphs: [
    "As a recent graduate stepping into web development, I've built a solid foundation through hands-on projects and guidance from mentors. I'm passionate about front-end development with React.js, JavaScript, HTML and CSS, and I take pride in turning Figma designs into pixel-perfect pages.",
    "I've worked with RESTful APIs — from Shopify to Java-based services — connecting front-end features to back-end systems, and I'm growing my experience with MongoDB for dynamic, data-driven apps.",
    "Next, I want to grow in a professional team, deepen my back-end knowledge, and keep learning the tools and methods that make complete, efficient web applications.",
  ],
};

export const CONTACT = {
  email: "samrudhmgowda61@gmail.com",
  phone: "+91 6362294354",
  phoneHref: "tel:+916362294354",
  address: "BTM Stage 2, Dollars Layout, Bengaluru",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Samrudhmg?tab=repositories", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samrudh-m-gowda/", icon: "linkedin" },
  { label: "Email", href: `mailto:${CONTACT.email}`, icon: "mail" },
  { label: "Phone", href: CONTACT.phoneHref, icon: "phone" },
] as const;

export const PROJECTS = [
  {
    title: "ShopIt — E-Commerce",
    kind: "Full-stack web app",
    image: ecommerce,
    accent: "#e10600",
    description:
      "A fully functional e-commerce store with product listings, categories, a shopping cart and user authentication — a React front end backed by a Node.js API and MongoDB.",
    technologies: ["React", "Node.js", "MongoDB", "HTML", "CSS"],
    link: "https://github.com/Samrudhmg/Ecommerce-WebApp",
  },
  {
    title: "Sundown Studio",
    kind: "Animated landing page",
    image: sundown,
    accent: "#ff4122",
    description:
      "A fully responsive, motion-rich studio site. Smooth scrolling and reveals are powered by GSAP and Locomotive Scroll, with live interactions written in vanilla JavaScript and CSS.",
    technologies: ["JavaScript", "GSAP", "Locomotive", "HTML", "CSS"],
    link: "https://github.com/Samrudhmg/Sundown-studios",
  },
  {
    title: "Duo Studio",
    kind: "Agency site recreation",
    image: duo,
    accent: "#b5121b",
    description:
      "A recreation of the Duo Studio agency website — bold typography, a custom cursor and scroll-triggered animations built with GSAP and Locomotive Scroll.",
    technologies: ["JavaScript", "GSAP", "Locomotive", "HTML", "CSS"],
    link: "https://github.com/Samrudhmg/Duo-studio-Clone",
  },
  {
    title: "Two Good Co.",
    kind: "Brand site recreation",
    image: twoGood,
    accent: "#f0364a",
    description:
      "A React recreation of the Two Good Co. landing page, matching its oversized type, hover interactions and responsive layout from the original design.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/Samrudhmg/Two-Good-Clone",
  },
];

export const EDUCATION = [
  {
    year: "Dec 2022 — Jan 2024",
    role: "Full Stack Development",
    place: "J-Spiders",
    note: "Intensive training in the full web stack — front end, back end and databases.",
  },
  {
    year: "Jul 2019 — Aug 2022",
    role: "Bachelor of Computer Applications",
    place: "Sir M.V. Govt. Science College",
    note: "Programming fundamentals, data structures, databases and web technologies.",
  },
  {
    year: "Jul 2017 — May 2019",
    role: "Pre-University",
    place: "Sri Adichunchanagiri Independent PU College",
    note: "",
  },
];
