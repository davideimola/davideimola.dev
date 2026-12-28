import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArgusEyes } from "../../../components/ui/ArgusEyes";
import { ButtonLink } from "../../../components/ui/Button";
import { DrawnCover } from "../../../components/ui/DrawnCover";
import { DrawnThing } from "../../../components/ui/DrawnThing";
import { Marker } from "../../../components/ui/Marker";
import { Tape, type TapeTilt } from "../../../components/ui/Tape";
import { drawProject, PROJECT_BOX } from "../../../drawings/project-things";
import { EVENTS, eventAttributes } from "../../../lib/analytics";
import type { Project } from "../../../lib/content";
import { getAllProjects, getOssContributions, getPostBySlug } from "../../../lib/content";
import { loadDrawableCover } from "../../../lib/cover-files";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";

const DESCRIPTION = "What I build, in the open and for myself.";

export const metadata: Metadata = {
  title: "Built",
  description: DESCRIPTION,
  openGraph: {
    title: "Built · Davide Imola",
    description: DESCRIPTION,
    url: "https://davideimola.dev/projects",
    images: [
      {
        url: ogImageUrl({
          title: "Built",
          category: "projects",
          path: "/projects",
          lead: DESCRIPTION,
        }),
        ...OG_SIZE,
      },
    ],
  },
};

// A private repository has nowhere public to point, so its row is not a link.
// A page of this site (`url: "/skills"`) opens in place, anything else in a new tab.
function hrefOf(project: Project): string | undefined {
  return project.url ?? project.github;
}

function startYear(period: string): string {
  return period.match(/\d{4}/)?.[0] ?? period;
}

function Group({ tape, tilt, children }: { tape: string; tilt: TapeTilt; children: ReactNode }) {
  return (
    <section className="mt-14 md:mt-16 grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-5 lg:gap-14">
      <Tape as="h2" tilt={tilt} size="lg" className="self-start">
        {tape}
      </Tape>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function ProjectRow({ project, last }: { project: Project; last: boolean }) {
  const href = hrefOf(project);
  const Row = href ? "a" : "div";
  const drawing = drawProject(project.slug);
  return (
    <Row
      {...(href
        ? href.startsWith("/")
          ? { href }
          : { href, target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`group grid grid-cols-[72px_minmax(0,1fr)] md:grid-cols-[96px_200px_minmax(0,1fr)] gap-x-5 md:gap-x-7 gap-y-1.5 py-[22px] border-t border-border md:items-center no-underline ${
        last ? "border-b" : ""
      }`}
    >
      <span className="row-span-2 md:row-span-1">
        {drawing && <DrawnThing drawing={drawing} size={PROJECT_BOX} className="w-full h-auto" />}
      </span>
      <span
        className={`font-sans font-bold text-[24px] md:text-[28px] tracking-[-0.03em] text-fg ${
          href ? "group-hover:text-accent transition-colors duration-150" : ""
        }`}
      >
        {project.title}
      </span>
      <span className="font-sans text-[16px] md:text-[17px] leading-[1.55] text-fg-body">
        {project.description}
      </span>
    </Row>
  );
}

// Only what I build: the flagship and the rest of what I build in the open,
// then what I build for myself,
// then upstream contributions. The day job lives on /cv and /about, the
// communities on /sharing, so neither is restated here.
export default function ProjectsPage() {
  const projects = getAllProjects().filter((p) => p.status !== "archived");
  const oss = getOssContributions();
  const flagship = projects.find((p) => p.flagship);
  const byGroup = (group: Project["group"]) =>
    projects.filter((p) => p.group === group && p !== flagship);
  const open = byGroup("open");
  const personal = byGroup("personal");
  const flagshipPost = flagship?.post ? getPostBySlug(flagship.post) : null;
  if (flagship?.post && !flagshipPost) {
    throw new Error(`/projects: the flagship's post "${flagship.post}" does not exist.`);
  }

  const drawing = flagshipPost?.heroImage ? loadDrawableCover(flagshipPost.heroImage) : null;

  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-16">
      <header className="flex flex-col gap-6 max-w-[900px]">
        <Tape tilt={0} size="lg">
          Built by me
        </Tape>
        <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[1] tracking-[-0.045em]">
          What I build, in the open and <Marker>for myself</Marker>.
        </h1>
      </header>

      {flagship && (
        <section className="mt-14 md:mt-[72px] pt-8 border-t border-rule grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_500px] gap-8 lg:gap-14">
          <div className="flex flex-col gap-[18px]">
            <span className="font-mono text-[13px] text-fg-subtle">
              In the open · {startYear(flagship.period)} to present
            </span>
            <h2 className="m-0 font-sans font-bold text-fg text-[44px] md:text-[56px] leading-none tracking-[-0.045em]">
              {flagship.title}
            </h2>
            <p className="m-0 font-sans text-[18px] md:text-[21px] leading-[1.55] text-fg-body max-w-[620px]">
              {flagship.description}
            </p>
            {flagship.highlights && (
              <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
                {flagship.highlights.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-baseline gap-2.5 font-sans text-[16px] leading-[1.5] text-fg-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 w-1.5 h-1.5 bg-fg translate-y-[-2px]"
                    />
                    {fact}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap items-center gap-5 mt-1.5">
              {flagship.github && (
                <ButtonLink
                  variant="primary"
                  size="lg"
                  href={flagship.github}
                  {...eventAttributes(EVENTS.flagshipRepo, {
                    project: flagship.slug,
                    from: "projects",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                </ButtonLink>
              )}
              {flagshipPost && (
                <ButtonLink variant="link" size="lg" href={`/blog/${flagshipPost.slug}`}>
                  Read: {flagshipPost.title.split(":")[0]}
                </ButtonLink>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:pt-2">
            {drawing && flagshipPost && (
              <a href={`/blog/${flagshipPost.slug}`} aria-label={`Read: ${flagshipPost.title}`}>
                <ArgusEyes>
                  <DrawnCover
                    light={drawing.light}
                    dark={drawing.dark}
                    alt={flagshipPost.heroImageAlt ?? flagshipPost.title}
                  />
                </ArgusEyes>
              </a>
            )}
            {flagship.quickstart && (
              <pre className="m-0 bg-surface border border-border px-5 py-[18px] font-mono text-[14px] leading-[1.6] text-fg whitespace-pre-wrap break-words">
                <span className="text-fg-subtle select-none" aria-hidden="true">
                  ${" "}
                </span>
                {flagship.quickstart}
              </pre>
            )}
            <span className="font-mono text-[13px] text-fg-subtle">
              {flagship.tags.join(" · ")}
            </span>
          </div>
        </section>
      )}

      {open.length > 0 && (
        <Group tape="In the open" tilt={2}>
          {open.map((p, i) => (
            <ProjectRow key={p.slug} project={p} last={i === open.length - 1} />
          ))}
        </Group>
      )}

      {personal.length > 0 && (
        <Group tape="For myself" tilt={1}>
          {personal.map((p, i) => (
            <ProjectRow key={p.slug} project={p} last={i === personal.length - 1} />
          ))}
        </Group>
      )}

      {oss.length > 0 && (
        <Group tape="Upstream" tilt={2}>
          <div className="flex flex-col gap-3.5">
            <p className="m-0 font-sans text-[16px] text-fg-subtle">Projects I contributed to.</p>
            <div className="flex flex-wrap gap-x-10 gap-y-5">
              {oss.map((c) => (
                <a
                  key={c.name}
                  href={c.url ?? c.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 no-underline max-w-[260px]"
                >
                  <span className="font-sans font-semibold text-[19px] text-fg group-hover:text-accent transition-colors duration-150">
                    {c.name}
                  </span>
                  <span className="font-sans text-[15px] text-fg-subtle">{c.description}</span>
                </a>
              ))}
            </div>
          </div>
        </Group>
      )}
    </div>
  );
}
