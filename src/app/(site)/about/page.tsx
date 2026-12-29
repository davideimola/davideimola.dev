import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "../../../components/ui/JsonLd";
import { Marker } from "../../../components/ui/Marker";
import { ObjectShelf, type ShelfItem } from "../../../components/ui/ObjectShelf";
import { Photo } from "../../../components/ui/Photo";
import { Tape } from "../../../components/ui/Tape";
import { drawShelf } from "../../../drawings/shelf-layout";
import { pageAlternates } from "../../../lib/alternates";
import { getAllPosts, getAllProjects } from "../../../lib/content";
import {
  getAboutNarrative,
  getIdentity,
  getOrganisedEvents,
  getTotalTalkCount,
  getTrajectory,
  type ResolvedPhase,
  shortOrg,
} from "../../../lib/cv";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";
import { PERSON_SCHEMA } from "../../../lib/schema";

const DESCRIPTION =
  "Tech Lead building AI agents for cybersecurity, open source builder. I believe what you learn must be shared.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: pageAlternates("/about"),
  openGraph: {
    title: "About · Davide Imola",
    images: [
      {
        url: ogImageUrl({ title: "About", category: "about", path: "/about", lead: DESCRIPTION }),
        ...OG_SIZE,
      },
    ],
    description: DESCRIPTION,
    url: "https://davideimola.dev/about",
  },
};

type Thing = Omit<ShelfItem, "drawing">;

// The one thing on this page that is not derived from the CV Record. Hobbies are
// deliberately outside the story: they are what the page closes with, not a step of
// it, and never in the header, where a reader is still finding out what I do.
const HOBBIES: Thing[] = [
  {
    thing: "football",
    label: "Football",
    title: "Football",
    text: "I play futsal and follow Hellas Verona, home games included.",
  },
  {
    thing: "kettle",
    label: "BBQ",
    title: "BBQ, low and slow",
    text: "Long cooks, sous vide, underrated cuts. Favourite: skirt steak.",
  },
  {
    thing: "wine",
    label: "Wine",
    title: "Wine and spirits",
    text: "I built an app to remember what I opened and what I thought of it.",
  },
  {
    thing: "controller",
    label: "Games",
    title: "Video games",
    text: "RPGs and action-adventure. Clair Obscur, Baldur's Gate 3, Zelda.",
  },
  {
    thing: "d20",
    label: "D&D",
    title: "Tabletop and D&D",
    text: "Board game collector, playing a campaign, writing one to DM.",
  },
  {
    thing: "cards",
    label: "Cards",
    title: "Pokémon cards",
    text: "Building the Pokédex in rare and full-art variants.",
  },
  {
    thing: "comic",
    label: "Comics & Manga",
    title: "Comics and manga",
    text: "Daredevil and Batman, Slam Dunk and One-Punch Man.",
  },
  {
    thing: "clapper",
    label: "Movies",
    title: "Movies",
    text: "Fantasy and action. Lord of the Rings is untouchable.",
  },
  {
    thing: "television",
    label: "TV Series",
    title: "TV series",
    text: "Fantasy and action here too. Lately, HBO's Harry Potter.",
  },
  {
    thing: "headphones",
    label: "Music",
    title: "Music",
    text: "From Linkin Park to De André, Eminem to Hans Zimmer.",
  },
  {
    thing: "torii",
    label: "Travel",
    title: "Travel",
    text: "I travel to learn. Japan was a dream; Asia draws me most.",
  },
  {
    thing: "belt",
    label: "JuJutsu",
    title: "JuJutsu",
    text: "Hontai Yōshin-ryū. Yellow belt; orange is next.",
  },
];

/** Things with their drawings: the scenes are looked at here, on the server. */
const onShelf = (things: Thing[]): ShelfItem[] => {
  const drawings = drawShelf(things.map((t) => t.thing));
  return things.map((t, i) => ({ ...t, drawing: drawings[i] }));
};

const inlineLink = "text-fg border-b border-fg no-underline hover:text-accent hover:border-accent";

function PhaseRow({
  phase,
  last,
  started,
}: {
  phase: ResolvedPhase;
  last: boolean;
  started: ReactNode;
}) {
  return (
    <article
      className={`grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-4 md:gap-14 py-8 md:py-9 ${
        last ? "" : "border-b border-border"
      }`}
    >
      <div className="flex md:flex-col items-baseline md:items-start gap-3 md:gap-2">
        <span className="font-mono text-[13px] text-fg-subtle md:pt-2.5">
          {phase.current ? phase.period.replace(/Present$/, "today") : phase.period}
        </span>
        <span className="font-sans text-[15px] text-fg-muted">{phase.credits.join(" · ")}</span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="m-0 font-sans font-bold text-[24px] md:text-[30px] tracking-[-0.03em] text-fg">
          {phase.title}
        </h3>
        <p className="m-0 font-sans text-[16px] leading-[1.65] text-fg-body">{phase.prose}</p>
        {phase.tools.length > 0 && (
          <span className="font-mono text-[13px] text-fg-subtle">{phase.tools.join(" · ")}</span>
        )}
        {started}
        {phase.opened.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-1.5">
            {phase.opened.map((question) => (
              <div
                key={question.name}
                className="bg-surface border border-border px-5 py-[18px] flex flex-col gap-1.5"
              >
                <span className="font-mono text-[12px] text-fg-subtle">Open question</span>
                <span className="font-sans font-bold text-[18px] text-fg">{question.name}</span>
                <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">
                  {question.body}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

// A past step as one row of a ruled list, its prose a click away.
function FoldedPhase({ phase, started }: { phase: ResolvedPhase; started: ReactNode }) {
  return (
    <details className="group border-b border-border">
      <summary className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[240px_minmax(0,1fr)_auto] gap-x-4 md:gap-x-14 gap-y-1 items-baseline py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-fg hover:text-accent transition-colors duration-150">
        <span className="font-mono text-[13px] text-fg-subtle max-md:col-start-1">
          {phase.period}
        </span>
        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 max-md:col-start-1">
          <span className="font-sans font-bold text-[21px] md:text-[24px] tracking-[-0.03em]">
            {phase.title}
          </span>
          <span className="font-sans text-[15px] text-fg-muted">{phase.credits.join(" · ")}</span>
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-[20px] leading-none max-md:col-start-2 max-md:row-start-1 max-md:row-span-2 max-md:self-center"
        >
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <div className="md:pl-[296px] pb-7 flex flex-col gap-3">
        <p className="m-0 font-sans text-[16px] leading-[1.65] text-fg-body">{phase.prose}</p>
        {phase.tools.length > 0 && (
          <span className="font-mono text-[13px] text-fg-subtle">{phase.tools.join(" · ")}</span>
        )}
        {started}
      </div>
    </details>
  );
}

function splitLastWord(text: string): [string, string] {
  const i = text.trimEnd().lastIndexOf(" ");
  return i < 0 ? ["", text] : [text.slice(0, i + 1), text.slice(i + 1)];
}

export default function AboutPage() {
  const identity = getIdentity();
  const { lead, creed } = getAboutNarrative();
  const phases = getTrajectory();
  // Conference series only, which `noun` identifies: what a step *started* is the
  // community and the conference, and the meetup nights and the hackathon are what
  // that community then does. /cv lists all of them.
  const organised = getOrganisedEvents().filter((event) => event.noun === "edition");
  const talkCount = getTotalTalkCount();
  const projects = getAllProjects();

  const work: Thing[] = [
    {
      thing: "laptop",
      label: "Work",
      title: "Work",
      text: "Tech Lead at RedCarbon, building the AI agents that run on its platform.",
    },
    {
      thing: "containers",
      label: "Infrastructure",
      title: "Infrastructure",
      text: "Pipelines, clusters and dashboards. It is a product, and its users are developers.",
    },
    {
      thing: "feather",
      label: "Argus",
      title: "Argus",
      text: "My open-source AI security review agent, written in Go.",
    },
    {
      thing: "notebook",
      label: "Writing",
      title: "Writing",
      text: `${getAllPosts().length} posts on AI agents, security, Go and what did not work.`,
    },
    {
      thing: "microphone",
      label: "Talks",
      title: "Talks",
      text: `${talkCount} talks and appearances so far.`,
    },
    {
      thing: "community",
      label: "Community",
      title: "Community",
      text: "I co-founded Schrodinger Hat and ran it from 2022 to 2026. Now Verona Devs, in my city.",
    },
  ];

  const creedIndex = phases.findIndex((p) => p.slug === creed.phase);
  // In order: the past steps folded to a row each, today in full.
  const isPast = (p: ResolvedPhase) => !p.current && p.opened.length === 0;
  const past = phases.filter(isPast);
  const now = phases.filter((p) => !isPast(p));
  const creedImage = creedIndex < 0 ? undefined : phases[creedIndex].image;
  const [creedHead, creedLast] = splitLastWord(creed.quote);

  // Derived, not restated: the communities from the Record, the conferences
  // from the talk archive's organiser flag, the total from its length.
  const startedLine = (phase: ResolvedPhase) => {
    if (phase.started.length === 0) return null;
    return (
      <span className="font-mono text-[13px] text-fg-subtle">
        Started here:{" "}
        {phase.started.map((engagement) => {
          const project = projects.find((p) => p.slug === engagement.slug);
          const href = project?.url;
          return (
            <span key={engagement.slug}>
              {href ? (
                <a href={href} className={inlineLink}>
                  {shortOrg(engagement)}
                </a>
              ) : (
                shortOrg(engagement)
              )}
              {" · "}
            </span>
          );
        })}
        {organised.map((event) => (
          <span key={event.slug}>
            {event.label}
            {" · "}
          </span>
        ))}
        <a href="/sharing" className={inlineLink}>
          {talkCount} talks so far
        </a>
      </span>
    );
  };

  const renderPhases = (list: ResolvedPhase[]) =>
    list.map((phase, i) => (
      <PhaseRow
        key={phase.slug}
        phase={phase}
        last={i === list.length - 1}
        started={startedLine(phase)}
      />
    ));

  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-12">
      <JsonLd data={PERSON_SCHEMA} />

      <header className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 lg:gap-14 items-center">
        <div className="flex flex-col gap-6">
          <Tape tilt={0}>About</Tape>
          <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[64px] leading-[0.98] tracking-[-0.045em]">
            Ten years of pipelines, then the agents that run on them.
          </h1>
          <p className="m-0 font-sans text-[18px] sm:text-[21px] leading-[1.55] text-fg-muted max-w-[640px]">
            {lead}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[14px] text-fg-subtle">
            <span>{identity.location}</span>
            <span aria-hidden="true">·</span>
            <Link href="/cv" className={inlineLink}>
              The dated version: my CV
            </Link>
          </div>
        </div>
        <ObjectShelf items={onShelf(work)} />
      </header>

      {/* The trajectory is the page: each step's prose, what it left behind,
          set going and opened, all from the CV Record. */}
      <section className="mt-12 md:mt-14 pt-8 border-t border-rule flex flex-col">
        <h2 className="m-0 pb-4 border-b border-rule font-sans font-bold text-fg text-[28px] md:text-h2 tracking-[-0.03em]">
          How I got here
        </h2>
        {past.map((phase) => (
          <FoldedPhase key={phase.slug} phase={phase} started={startedLine(phase)} />
        ))}
        {renderPhases(now)}
      </section>

      {creedIndex >= 0 && (
        <section className="mt-2 py-10 border-t border-b border-rule grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-14 items-center">
          <div className="flex flex-col gap-3.5">
            <p className="m-0 font-sans font-bold text-fg text-[36px] sm:text-[52px] leading-[1.02] tracking-[-0.045em]">
              {creedHead}
              <Marker>{creedLast}</Marker>
            </p>
            <p className="m-0 font-sans text-[17px] sm:text-[18px] leading-[1.5] text-fg-muted">
              {creed.gloss}
            </p>
          </div>
          {creedImage && (
            <figure className="m-0 flex flex-col gap-2">
              <div className="relative w-full h-[236px]">
                <Photo
                  src={creedImage.src}
                  alt={creedImage.caption}
                  sizes="420px"
                  position="object-[center_45%]"
                />
              </div>
              <figcaption className="font-mono text-[13px] text-fg-subtle">
                {creedImage.caption}
              </figcaption>
            </figure>
          )}
        </section>
      )}

      <section className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-8 lg:gap-14 items-center">
        <div className="flex flex-col items-start gap-4">
          <Tape tilt={1}>Off the clock</Tape>
          <h2 className="m-0 font-sans font-bold text-fg text-[28px] md:text-h2 leading-[1.15] tracking-[-0.03em]">
            Pick one and break the ice
          </h2>
          <p className="m-0 max-w-[460px] font-sans text-[17px] md:text-[18px] leading-[1.55] text-fg-body">
            To trust someone, I think you have to know them outside work too. So here are some of my
            hobbies: any of them is a good way to start talking to me.
          </p>
          <p className="m-0 max-w-[460px] font-sans text-[16px] leading-[1.55] text-fg-muted">
            What I'm up to this month, reading included, lives on{" "}
            <Link href="/now" className={inlineLink}>
              now
            </Link>
            ; the desk, on{" "}
            <Link href="/uses" className={inlineLink}>
              uses
            </Link>
            .
          </p>
        </div>
        <ObjectShelf items={onShelf(HOBBIES)} />
      </section>

      <p className="m-0 pt-6 border-t border-border font-sans text-[16px] text-fg-muted">
        Want to talk engineering, community or a talk at your event?{" "}
        <Link href="/contact" className={inlineLink}>
          Say hello
        </Link>
        .
      </p>
    </div>
  );
}
