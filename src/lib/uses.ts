// What /uses lists. Hand-written: change UPDATED with it. The hardware is tied to
// the drawn desk (src/drawings/desk.ts): a new thing needs a part there, and
// uses.test.ts fails when the two do not match.
import type { DeskThing } from "../drawings/desk";

export const UPDATED = "December 2026";

export interface Tool {
  name: string;
  description: string;
  href?: string;
}
export interface Hardware extends Tool {
  thing: DeskThing;
}

export const HARDWARE: Hardware[] = [
  {
    name: 'MacBook Pro 14" M5 Pro (2026)',
    thing: "laptop",
    description: "Primary machine. Fast enough that I've stopped thinking about performance.",
  },
  {
    name: "UGREEN RevoDok Max 213 · 13-in-1 Thunderbolt 4",
    thing: "hub",
    description:
      "The desk hub. One cable docks the MacBook: dual 4K display, 90W charging, and every peripheral at once.",
  },
  {
    name: 'Samsung LU28R550 · 28" 4K UHD',
    thing: "monitor",
    description: "3840×2160, 60Hz, HDR10, 99% sRGB.",
  },
  {
    name: 'Dell S2722QC · 27" 4K UHD',
    thing: "portrait",
    description:
      "Second display, rotated to portrait for long docs and code review. USB-C hub, 3840×2160, 60Hz.",
  },
  {
    name: "Aukey Webcam",
    thing: "webcam",
    description: "External webcam for calls, talks, and workshops.",
  },
  {
    name: "Kinesis Freestyle Edge",
    thing: "keyboard",
    description:
      "Split mechanical keyboard, Cherry MX Brown switches. Takes a week to adapt, worth it.",
  },
  {
    name: "ProtoArc EM11",
    thing: "mouse",
    description: "Ergonomic vertical mouse. Still vertical, because it saved my wrist.",
  },
  {
    name: "Audio-Technica ATH-M50x",
    thing: "headphones",
    description: "Professional monitor headphones. Daily driver for focus work and calls.",
  },
  {
    name: "AirPods 5",
    thing: "airpods",
    description: "Noise cancelling for when the desk is not a quiet one.",
  },
  {
    name: "Soundcore Space One",
    thing: "travel",
    description:
      "The travel pair: over-ear, noise cancelling. The Audio-Technica never leave the desk.",
  },
  {
    name: "Elgato Wave:3",
    thing: "microphone",
    description: "USB condenser mic, 24-bit/96kHz. For talks, podcasts, and remote meetings.",
  },
  {
    name: "Flexispot E5 Pro",
    thing: "desk",
    description: "Height-adjustable standing desk with memory presets.",
  },
  {
    name: "Secretlab Titan Evo 2022",
    thing: "chair",
    description: "Chair with 4-way lumbar support. Long sessions, no back pain.",
  },
  {
    name: "iPad Pro + Apple Pencil",
    thing: "tablet",
    description:
      "For sketching ideas, annotating, and thinking visually when the screen isn't enough.",
  },
  {
    name: "Paper and pen",
    thing: "paper",
    description: "Still the fastest way to think. Always on the desk.",
  },
];

export const SOFTWARE: Tool[] = [
  {
    name: "Claude Code",
    description:
      "Where most of the code gets written now. Git too: commits, branches and rebases mostly go through it.",
  },
  {
    name: "T3 Code",
    description:
      "Where the agents run: one thread per task, side by side, with the diff to read next to the conversation. It replaced VS Code, which I was only keeping to review what changed.",
  },
  {
    name: "iTerm2 + oh-my-zsh",
    description: "Terminal setup. Unchanged for years, which means it works.",
  },
  {
    name: "Zen",
    description:
      "Trying it since Arc was wound down. Workspaces keep work and personal apart, the way Arc's spaces did. Dia, Arc's successor, did not stick.",
  },
  {
    name: "Raycast",
    description:
      "Replaced Spotlight. Launcher, clipboard history, snippets. Faster than I expected.",
  },
  {
    name: "1Password",
    description: "Password manager. Non-negotiable, especially working in security.",
  },
  {
    name: "Trilium",
    description:
      "Notes and everything I write, self-hosted, next to the second-brain tools I build for myself: tsundoku, bindex, kanpai. It took over from Obsidian.",
  },
  {
    name: "pgAdmin",
    description:
      "For when I have to query a database by hand. Looking for something better; suggestions welcome.",
  },
  {
    name: "diagrams.net",
    description: "Go-to for architecture diagrams, flows, and system design sketches.",
  },
  {
    name: "Slidev",
    description:
      "Every deck is Markdown and Vue, with a theme built on the same brand as this site. A talk starts as a brief and becomes slides through a few Claude Code skills. All of it is public.",
    href: "https://github.com/davideimola/presentations",
  },
];

export const STACK = [
  {
    category: "Languages",
    items: ["Go", "TypeScript", "Python"],
  },
  {
    category: "Frameworks",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    category: "Infrastructure",
    items: [
      "Kubernetes",
      "Flux",
      "Pulumi",
      "NATS",
      "GitHub Actions",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    category: "Cloud",
    items: [
      { name: "Google Cloud Platform", note: "current" },
      { name: "AWS", note: "previously" },
    ],
  },
  {
    category: "Services",
    items: [
      { name: "GitHub", note: null },
      { name: "Vercel", note: null },
      { name: "Figma", note: null },
    ],
  },
];
