import { drawProject, PROJECT_BOX } from "../../drawings/project-things";
import { EVENTS, eventAttributes } from "../../lib/analytics";
import type { Project } from "../../lib/content";
import { ButtonLink } from "../ui/Button";
import { DrawnThing } from "../ui/DrawnThing";
import { Tape } from "../ui/Tape";
import { ArgusFan } from "./ArgusFan";
import { HOME_H2, HOME_SECTION } from "./home-styles";

interface BuildingProps {
  argus: Project;
  /** Argus's cover, prepared, and what it shows. */
  drawing: { light: string; dark: string | null; alt: string };
  /** The other active projects, each with an object of its own. */
  others: Project[];
}

// BUILDING: Argus in the room of a picture and a paragraph, then the other tools
// as the objects that stand for them. The whole of it is one screen: the home is
// about who builds, and each project is told on /projects.
export function BuildingSection({ argus, drawing, others }: BuildingProps) {
  return (
    <section className={HOME_SECTION}>
      <div className="border-t border-rule pt-7 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-4">
            <Tape tilt={1}>Building</Tape>
            <h2 className={HOME_H2}>Argus, and the tools I need along the way</h2>
          </div>
          <ButtonLink variant="link" href="/projects">
            Everything I build
          </ButtonLink>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6 items-center">
          <ArgusFan {...drawing} />
          <div className="flex flex-col items-start gap-4">
            <h3 className="m-0 font-sans font-bold text-fg text-[24px] md:text-[28px] leading-[1.15] tracking-[-0.03em]">
              Argus keeps an eye on your code
            </h3>
            <p className="m-0 font-sans text-[17px] md:text-[19px] leading-[1.55] text-fg-body">
              An open source agent, in Go, that reviews code for security. It runs real scanners,
              then reasons about what they found like an analyst would.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {argus.github && (
                <ButtonLink
                  variant="link"
                  href={argus.github}
                  {...eventAttributes(EVENTS.flagshipRepo, { project: argus.slug, from: "home" })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                </ButtonLink>
              )}
              {argus.post && (
                <ButtonLink variant="link" href={`/blog/${argus.post}`}>
                  Why I built it
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
      <ul className="m-0 mt-6 p-0 list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 border-t border-rule">
        {others.map((p) => {
          const href = p.url ?? p.github;
          const drawn = drawProject(p.slug);
          const Row = href ? "a" : "div";
          return (
            <li key={p.slug} className="border-b border-border">
              <Row
                {...(href && { href })}
                {...(href && !href.startsWith("/")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex lg:flex-col items-center lg:items-start gap-4 lg:gap-3 py-4 lg:py-6 no-underline"
              >
                {drawn && (
                  <DrawnThing
                    drawing={drawn}
                    size={PROJECT_BOX}
                    className="w-[72px] lg:w-[104px] h-auto shrink-0"
                  />
                )}
                <span className="flex flex-col gap-1">
                  <span
                    className={`font-sans font-semibold text-[19px] leading-[1.25] tracking-[-0.015em] text-fg ${href ? "group-hover:text-accent transition-colors duration-150" : ""}`}
                  >
                    {p.title}
                  </span>
                  <span className="font-sans text-[15px] leading-[1.4] text-fg-subtle">
                    {p.tagline ?? p.tags.join(" · ")}
                  </span>
                </span>
              </Row>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
