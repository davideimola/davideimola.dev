import type { Metadata } from "next";
import { DrawnThing } from "../../../components/ui/DrawnThing";
import { Marker } from "../../../components/ui/Marker";
import { type RuledRow, RuledRows } from "../../../components/ui/RuledRows";
import { Tape } from "../../../components/ui/Tape";
import { drawSteps, STEP } from "../../../drawings/steps";
import { pageAlternates } from "../../../lib/alternates";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";

const DESCRIPTION = "The type, the drawings and the code behind these pages.";

export const metadata: Metadata = {
  title: "Colophon",
  description: DESCRIPTION,
  alternates: pageAlternates("/colophon"),
  openGraph: {
    title: "Colophon · Davide Imola",
    description: DESCRIPTION,
    url: "https://davideimola.dev/colophon",
    images: [
      {
        url: ogImageUrl({
          title: "Colophon",
          category: "site",
          path: "/colophon",
          lead: DESCRIPTION,
        }),
        ...OG_SIZE,
      },
    ],
  },
};

const caption = "mt-3 font-mono text-[13px] leading-[1.5] text-fg-subtle";

/** The same headphones twice: as they are built, and as they are drawn. */
function Steps() {
  const { built, drawn } = drawSteps();
  return (
    <div className="my-7 grid grid-cols-2 gap-5 sm:gap-10 max-w-[560px]">
      <figure className="m-0">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${STEP.width} ${STEP.height}`}
          className="block w-full h-auto overflow-visible"
        >
          <path d={built} className="fill-none stroke-fg-subtle" strokeWidth={0.6} />
        </svg>
        <figcaption className={caption}>What is built</figcaption>
      </figure>
      <figure className="m-0">
        <DrawnThing drawing={drawn} size={STEP} className="w-full h-auto" />
        <figcaption className={caption}>What is drawn</figcaption>
      </figure>
    </div>
  );
}

// Hand-written, like /uses. Every claim here is something the repo does, so
// change it when the stack changes.
const ROWS: RuledRow[] = [
  {
    label: "The mark",
    body: (
      <>
        A <em>d</em> and an <em>i</em> drawn as a git graph, tied with a red knot. The red belongs
        to the knot and to one marker per page, and nothing else on the site is allowed to wear it.
        The <a href="https://github.com/davideimola/brand#why-this-mark">story behind the mark</a>{" "}
        and every rule that follows from it live in{" "}
        <a href="https://github.com/davideimola/brand">their own repo</a>.
      </>
    ),
  },
  {
    label: "Type",
    body: "Schibsted Grotesk for the titles and the reading, IBM Plex Mono for dates, code and the small print, Barlow Condensed for the tape labels and nowhere else. All three are open fonts.",
  },
  {
    label: "Drawings",
    body: (
      <>
        <p>
          The post covers, the desk on <a href="/uses">the uses page</a>, the room on{" "}
          <a href="/sharing">the talks page</a>: each is a thing built in three dimensions, then
          drawn in the mark's stroke, ink on paper with round ends. The pen keeps only the lines you
          can see.
        </p>
        <Steps />
        <p>
          A cover has exactly one red detail and a night twin for the dark theme. Every drawing
          draws itself the first time it scrolls into view. On <a href="/about">the about page</a>{" "}
          you can pick the things up: three.js loads only after the drawing is done.
        </p>
      </>
    ),
  },
  {
    label: "Motion",
    body: "Only the brand, the drawings and the photo move, never the text you are reading. The mark ties its knot on the first visit to the home page, the marker draws its line once, my portrait takes its colour back under a brush, and a post closes on the knot. A post's cover and title travel with you when you open it. With reduced motion turned on, everything arrives already drawn.",
  },
  {
    label: "Code",
    body: (
      <>
        Next.js and TypeScript, Tailwind CSS, Biome, Vitest and Storybook, deployed on Vercel. The{" "}
        <a href="https://github.com/davideimola/davideimola.dev">source is public</a>, and the
        bigger decisions are written down as ADRs next to the code they explain.
      </>
    ),
  },
  {
    label: "Privacy",
    body: "Analytics are Umami: no cookies, no profile of you, so no banner asking about them. Comments under the posts live in GitHub Discussions, through giscus; what readers say on dev.to is fetched by the server and shown next to them.",
  },
  {
    label: "For machines",
    body: (
      <>
        An <a href="/rss.xml">RSS feed</a>, an <a href="/llms.txt">llms.txt</a>, and every post as
        plain Markdown at <code className="font-mono text-[0.9em]">/blog/slug.md</code>.
      </>
    ),
  },
  {
    label: "Paper",
    body: (
      <>
        The <a href="/cv">CV</a> prints from the same page you see, onto a single A4 sheet, always
        in the light palette.
      </>
    ),
  },
];

export default function ColophonPage() {
  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-10">
      <header className="flex flex-col items-start gap-5 max-w-[820px]">
        <Tape tilt={0}>Colophon</Tape>
        <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
          How this site is <Marker>made.</Marker>
        </h1>
        <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
          {DESCRIPTION} For anyone who reads the colophon first.
        </p>
      </header>

      <RuledRows rows={ROWS} />
    </div>
  );
}
