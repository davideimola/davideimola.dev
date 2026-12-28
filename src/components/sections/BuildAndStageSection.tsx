import { EVENTS, eventAttributes } from "../../lib/analytics";
import type { Project } from "../../lib/content";
import { formatDayMonth, formatDayMonthYear } from "../../lib/dates";
import type { StageRow } from "../../lib/home-cards";
import { city, eventName, stageTitle } from "../../lib/sharing";
import { ButtonLink } from "../ui/Button";
import { Tape } from "../ui/Tape";
import { HOME_H2, HOME_ROW, HOME_ROW_META, HOME_ROW_TITLE, HOME_SECTION } from "./home-styles";

const LIST = "m-0 p-0 w-full list-none border-t border-rule";

// The flagship is told on /projects, drawing included; the others have a home.
const hrefOf = (p: Project) => (p.flagship ? "/projects" : (p.url ?? p.github ?? "/projects"));

interface BuildAndStageProps {
  /** The project BUILDING leads with, then the others, as many as should show. */
  projects: Project[];
  stage: StageRow[];
}

// BUILDING and ON STAGE side by side, the same ruled rows: what I build (the
// second half of the headline) and where I say it out loud. No drawing here:
// Argus has its own on /projects.
export function BuildAndStageSection({ projects, stage }: BuildAndStageProps) {
  return (
    <section className={HOME_SECTION}>
      <div className="border-t border-rule pt-8 grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-12">
        <div className="flex flex-col items-start gap-5">
          <Tape tilt={1}>Building</Tape>
          <h2 className={HOME_H2}>{projects[0].title}, and my other tools</h2>
          <ul className={LIST}>
            {projects.map((p) => {
              const href = hrefOf(p);
              return (
                <li key={p.slug} className="border-b border-border">
                  <a
                    href={href}
                    {...(href.startsWith("/")
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    className={HOME_ROW}
                  >
                    <span className={HOME_ROW_TITLE}>{p.title}</span>
                    <span className={HOME_ROW_META}>{p.tagline ?? p.tags.join(" · ")}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <ButtonLink variant="link" size="sm" href="/projects">
            Everything I build
          </ButtonLink>
        </div>
        <div className="flex flex-col items-start gap-5">
          <Tape tilt={2}>On stage</Tape>
          <h2 className={HOME_H2}>Talks, next and latest</h2>
          <ul className={LIST}>
            {stage.map(({ talk, upcoming }) => (
              <li key={talk.slug} className="border-b border-border">
                <a href={`/sharing#${talk.slug}`} className={HOME_ROW}>
                  <span className={HOME_ROW_TITLE}>{stageTitle(talk)}</span>
                  <span className={HOME_ROW_META}>
                    {upcoming
                      ? `Next, ${formatDayMonth(talk.date)}`
                      : formatDayMonthYear(talk.date)}{" "}
                    · {eventName(talk.event)} · {city(talk.location)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink
            variant="link"
            size="sm"
            href="/sharing#speaker-kit"
            {...eventAttributes(EVENTS.speakingInvite, { from: "home" })}
          >
            Invite me to speak
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
