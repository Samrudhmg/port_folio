import {
  siHtml5,
  siCss,
  siJavascript,
  siReact,
  siTailwindcss,
  siBootstrap,
  siGsap,
  siNodedotjs,
  siMongodb,
  siFigma,
  siShopify,
} from "simple-icons";

export interface Skill {
  name: string;
  path: string;
  color: string;
}

const s = (name: string, icon: { path: string; hex: string }, color?: string): Skill => ({
  name,
  path: icon.path,
  color: color ?? `#${icon.hex}`,
});

export const SKILL_GROUPS: { title: string; blurb: string; items: Skill[] }[] = [
  {
    title: "Front end",
    blurb: "Where I live — building interfaces that match the design to the pixel.",
    items: [
      s("HTML5", siHtml5),
      s("CSS3", siCss, "#2f7bf6"),
      s("JavaScript", siJavascript),
      s("React", siReact),
      s("Tailwind CSS", siTailwindcss, "#38bdf8"),
      s("Bootstrap", siBootstrap, "#8f5cf7"),
    ],
  },
  {
    title: "Motion & design",
    blurb: "Scroll-driven animation and turning Figma files into living pages.",
    items: [s("GSAP", siGsap), s("Figma", siFigma, "#ff7262")],
  },
  {
    title: "Back end & APIs",
    blurb: "Connecting the UI to real data and services.",
    items: [s("Node.js", siNodedotjs, "#6cc24a"), s("MongoDB", siMongodb, "#4db33d"), s("Shopify API", siShopify, "#95bf47")],
  },
];

export const ALL_SKILLS = SKILL_GROUPS.flatMap((g) => g.items);
