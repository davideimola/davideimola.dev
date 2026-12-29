import { drawRoom, ROOM } from "../../drawings/room";
import { EVENTS, eventAttributes } from "../../lib/analytics";
import type { DaySide } from "../../lib/home-cards";
import { ButtonLink } from "../ui/Button";
import { Photo } from "../ui/Photo";
import { Tape } from "../ui/Tape";
import { Days } from "./Days";
import { HOME_STATEMENT } from "./home-styles";
import { RoomTurn } from "./RoomTurn";

const RETROSPECTIVE = "/images/blog/2026-retrospective";

// The photographs, in reading order: a room he filled, two stages, a community.
// Straight and edge to edge; the brand never tilts a photograph.
const PHOTOS = [
  {
    src: "/images/osday-audience.webp",
    alt: "The audience of Open Source Day in Florence: a full room under white vaults, everyone turned to the stage",
    caption: "Open Source Day, Florence",
    place: "col-span-2 aspect-[16/9] md:col-span-1 md:row-span-2 md:aspect-auto",
    position: "object-[60%_60%]",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  {
    src: "/images/golab-2026-room.webp",
    alt: "Davide speaking at GoLab 2026 in Bologna, seen from the back rows, between two screens with a failing Go test",
    caption: "GoLab, Bologna",
    place: "aspect-[4/3] md:aspect-auto",
    position: "object-[50%_50%]",
    sizes: "(min-width: 768px) 34vw, 50vw",
  },
  {
    src: `${RETROSPECTIVE}/reactjsday.webp`,
    alt: "Davide at the lectern of reactjsday 2026 in Verona, beside the conference banners",
    caption: "reactjsday, Verona",
    place: "row-span-2",
    position: "object-[50%_50%]",
    sizes: "(min-width: 768px) 60vw, 80vw",
  },
  {
    src: `${RETROSPECTIVE}/pignola.webp`,
    alt: "The group photo of ComeToCode 2026: about a hundred people in a cobbled square in Pignola",
    caption: "ComeToCode, Pignola",
    place: "aspect-[4/3] md:aspect-auto",
    position: "object-[60%_60%]",
    sizes: "(min-width: 768px) 34vw, 50vw",
  },
];

const ABOUT = "m-0 max-w-[400px] font-sans text-[18px] leading-[1.45] text-fg-body";
const CAPTION = "m-0 font-mono text-[13px] leading-[1.6] text-fg-subtle";

interface TalksEventsProps {
  /** Talks given on a stage: one chair each in the drawing. */
  onStage: number;
  stage: DaySide;
  /** Conferences the days on stage do not name. */
  spokenAt: string[];
  organised: DaySide;
  /** How many events he organised, and since when. */
  events: number;
  since: number | null;
  /** The community he runs now. */
  now: { name: string; join?: { label: string; href: string } } | null;
}

// TALKS & EVENTS: the photographs open it, then one room that turns from the
// speaker's side to the organiser's (a chair for every talk), then the days the
// headline speaks of, a side each.
export function TalksEventsSection({
  onStage,
  stage,
  spokenAt,
  organised,
  events,
  since,
  now,
}: TalksEventsProps) {
  return (
    <section className="mt-16 md:mt-24">
      <div className="relative">
        <div className="grid grid-cols-2 md:grid-cols-[1.7fr_1.35fr_1fr] md:grid-rows-2 gap-1 md:h-[320px] lg:h-[400px]">
          {PHOTOS.map((p) => (
            <div key={p.src} className={`relative overflow-hidden ${p.place}`}>
              <Photo src={p.src} alt={p.alt} sizes={p.sizes} position={p.position} />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 -bottom-3 max-w-[1136px] mx-auto px-4 sm:px-8 pointer-events-none">
          <Tape tilt={1} size="lg">
            Talks &amp; events
          </Tape>
        </div>
      </div>

      <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-8">
        <p className={CAPTION}>
          {PHOTOS.map((p, i) => (
            <span key={p.src}>
              {i > 0 && " · "}
              <span className="whitespace-nowrap">{p.caption}</span>
            </span>
          ))}
        </p>
        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 items-center">
          <div className="flex flex-col gap-5">
            <h2 className={HOME_STATEMENT}>
              Some days I take the stage. Other days I set out the chairs.
            </h2>
            <p className={CAPTION}>A chair for every talk, {onStage} so far.</p>
          </div>
          <RoomTurn drawing={drawRoom(onStage)} size={ROOM} chairs={onStage} />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          <Days
            tape="On stage"
            tilt={2}
            {...stage}
            action={
              <ButtonLink
                variant="link"
                href="/sharing#speaker-kit"
                {...eventAttributes(EVENTS.speakingInvite, { from: "home" })}
              >
                Invite me to speak
              </ButtonLink>
            }
          >
            {spokenAt.length > 0 && <p className={ABOUT}>Also at {spokenAt.join(", ")}.</p>}
            <ButtonLink variant="link" href="/sharing">
              Every talk
            </ButtonLink>
          </Days>
          <Days
            tape="Organising"
            tilt={0}
            {...organised}
            action={
              now?.join && (
                <ButtonLink
                  variant="link"
                  href={now.join.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {now.join.label}
                </ButtonLink>
              )
            }
          >
            <p className={ABOUT}>
              {events} events since {since}
              {now && `, and now a community at home: ${now.name}`}.
            </p>
            <ButtonLink variant="link" href="/sharing#organising">
              Every event I organised
            </ButtonLink>
          </Days>
        </div>
      </div>
    </section>
  );
}
