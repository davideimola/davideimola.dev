import type { Drawing } from "@davideimola/brand/objects";
import type { Metadata } from "next";
import Link from "next/link";
import { ShelfNow } from "../../../components/sections/ShelfNow";
import { DrawnThing } from "../../../components/ui/DrawnThing";
import { Marker } from "../../../components/ui/Marker";
import { Photo } from "../../../components/ui/Photo";
import { Tape } from "../../../components/ui/Tape";
import { drawProject, drawThing, PROJECT_BOX } from "../../../drawings/project-things";
import { pageAlternates } from "../../../lib/alternates";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";

const DESCRIPTION = "What I'm working on, learning, and thinking about right now.";

export const metadata: Metadata = {
  title: "Now",
  description: DESCRIPTION,
  alternates: pageAlternates("/now"),
  openGraph: {
    title: "Now · Davide Imola",
    description: DESCRIPTION,
    url: "https://davideimola.dev/now",
    images: [
      {
        url: ogImageUrl({ title: "Now", category: "now", path: "/now", lead: DESCRIPTION }),
        ...OG_SIZE,
      },
    ],
  },
};

// Hand-written: change it with the prose below.
const LAST_UPDATED = "December 2026";

// The prose here is updated by hand, but the shelf strip is read out of the
// library on every revalidation, hourly.
export const revalidate = 3600;

const LEARNING = [
  {
    kicker: "Learning",
    title: "Working with AI",
    body: 'Until recently the answer was "write more code". Now it is knowing when and how to use AI: agents, tools, prompting patterns.',
  },
  {
    kicker: "Learning",
    title: "Security, daily practice",
    body: "SOC teams, threat models, secure architectures. Outbox pattern, event integrity, secure-by-design API boundaries. Less course, more practice.",
  },
  {
    kicker: "Building for myself",
    title: "A second brain",
    body: "tsundoku for the library, bindex for the Pokémon cards, kanpai for the wine, Trilium for what I write. In daily use and never finished, which is the point.",
  },
];

const inlineLink = "text-fg border-b border-fg no-underline hover:text-accent hover:border-accent";

const title = "m-0 font-sans font-bold text-[22px] md:text-[24px] tracking-[-0.025em] text-fg";
const prose = "m-0 font-sans text-[17px] leading-[1.6] text-fg-body";

/** Something being worked on, with the object that stands for it. */
function Item({
  title: name,
  href,
  drawing,
  children,
}: {
  title: string;
  href?: string;
  drawing: Drawing | null;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[72px_minmax(0,1fr)] md:grid-cols-[96px_minmax(0,1fr)] gap-x-5 md:gap-x-8 gap-y-3 md:gap-y-2 items-center md:items-start py-7 first:pt-0 border-b border-border last:border-0">
      {drawing && (
        <DrawnThing drawing={drawing} size={PROJECT_BOX} className="w-full h-auto md:row-span-2" />
      )}
      <h2 className={`${title} md:col-start-2`}>
        {href ? (
          <Link href={href} className="no-underline text-fg hover:text-accent">
            {name}
          </Link>
        ) : (
          name
        )}
      </h2>
      <p className={`${prose} col-span-2 md:col-span-1 md:col-start-2 max-w-[720px]`}>{children}</p>
    </div>
  );
}

function Band({
  tape,
  tilt,
  first = false,
  children,
}: {
  tape: string;
  tilt: 0 | 1 | 2;
  first?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-6 md:gap-14 ${
        first ? "pt-12 md:pt-[52px]" : "mt-12 md:mt-[52px] pt-10 md:pt-11 border-t border-rule"
      }`}
    >
      <Tape tilt={tilt} className="self-start">
        {tape}
      </Tape>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function NowPage() {
  const veneto = drawProject("techinveneto");
  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-12">
      <header className="flex flex-col gap-[22px] max-w-[900px]">
        <Tape tilt={0}>Now</Tape>
        <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
          What I'm focused on <Marker>right now.</Marker>
        </h1>
        <p className="m-0 font-sans text-[18px] sm:text-[21px] leading-[1.55] text-fg-muted max-w-[720px]">
          I'm a Tech Lead at RedCarbon, working from Verona, Italy. I'm open to talks and workshops,
          and I'm not looking for a new role.
        </p>
        <p className="m-0 font-mono text-[14px] text-fg-subtle">
          Updated {LAST_UPDATED} · a{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLink}
          >
            /now page
          </a>
          , rewritten when something changes
        </p>
      </header>

      <Band tape="At work" tilt={1} first>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col">
            <Item title="Learning to lead people" drawing={drawThing("community")}>
              Still a Tech Lead, and more and more of the job is people, even if nobody made it
              official. I'm learning how to approach each person, how to split the work, and how to
              understand what someone needs to do their best. Most of it I'm figuring out as I go.
            </Item>
            <Item title="Argus" href="/projects" drawing={drawThing("feather")}>
              Open-source AI agent for security code reviews, written in Go. It now runs two ways:
              as a colleague that runs real scanners and reasons about the findings, or as a
              toolbox, an MCP server that hands those scanners to the AI you already use, so your
              own Claude does the reasoning and Argus needs no model of its own.
            </Item>
            <Item title="Agent Skills" href="/skills" drawing={drawProject("agent-skills")}>
              The practices from my GoLab talk, packaged so your agent can apply them to your repo:
              it sets up security CI, audits the code with evidence for every finding, and proves a
              suspected logic bug with a failing test before anyone fixes it. Go is the first pack
              and TypeScript is on its way, starting with the proofs. Next to them I publish the
              skills I run my writing and speaking with, to read and borrow from.
            </Item>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-border">
            {LEARNING.map((item, i) => (
              <div
                key={item.title}
                className={`flex flex-col gap-1.5 pt-5 ${
                  i === 0
                    ? "md:pr-6"
                    : `border-t md:border-t-0 md:border-l border-border mt-5 md:mt-0 ${
                        i === LEARNING.length - 1 ? "md:pl-6" : "md:px-6"
                      }`
                }`}
              >
                <span className="font-mono text-[12px] text-fg-subtle">{item.kicker}</span>
                <span className="font-sans font-bold text-[18px] text-fg">{item.title}</span>
                <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">
                  {item.body}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band tape="Community" tilt={2}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_190px] gap-8 lg:gap-14 items-center">
          <div className="flex flex-col gap-3">
            <h2 className={title}>Bringing people together in Verona</h2>
            <p className={prose}>
              With a few others I started{" "}
              <a
                href="https://t.me/verona_devs"
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                Verona Devs
              </a>
              , a community for the tech people of the city and its province. It lives on Telegram,
              and the first meetup is planned for February 2027. I also built{" "}
              <a
                href="https://www.techinveneto.it"
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                Tech in Veneto
              </a>
              , which collects the tech events of the region from the communities' own calendars.
            </p>
            <p className="m-0 font-sans text-[15px] leading-[1.6] text-fg-muted">
              2026 was the last year of Schrodinger Hat and of Open Source Day. What we did there
              stays on{" "}
              <Link href="/sharing#organising" className={inlineLink}>
                Talks &amp; events
              </Link>
              .
            </p>
          </div>
          {veneto && (
            <DrawnThing
              drawing={veneto}
              size={PROJECT_BOX}
              className="w-[150px] lg:w-full h-auto"
            />
          )}
        </div>
      </Band>

      <Band tape="Off the clock" tilt={0}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-10 lg:gap-12">
          {/* What the library says is open. Renders nothing when it has nothing. */}
          <ShelfNow />
          <figure className="m-0 flex flex-col gap-3.5">
            <div className="relative w-full aspect-[3/2] overflow-hidden border border-border">
              <Photo
                src="/images/blog/2026-retrospective/ju-jutsu.webp"
                alt="The Ju Jutsu group in white gis on the mats of the dojo, the new yellow belts kneeling in the front row"
                sizes="(min-width: 1024px) 360px, 100vw"
                position="object-bottom"
              />
            </div>
            <figcaption className="flex flex-col gap-[3px]">
              <span className="font-sans font-bold text-[17px] text-fg">JuJutsu</span>
              <span className="font-sans text-[14px] leading-[1.5] text-fg-muted">
                Hontai Yōshin-ryū. I earned my yellow belt this year, my first one, and I'm working
                towards orange.
              </span>
            </figcaption>
          </figure>
        </div>
      </Band>
    </div>
  );
}
