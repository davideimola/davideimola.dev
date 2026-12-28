import Image from "next/image";
import { EVENTS, eventAttributes } from "../../lib/analytics";
import { BrushPhoto } from "../ui/BrushPhoto";
import { ButtonLink } from "../ui/Button";
import { Marker } from "../ui/Marker";
import { Tape } from "../ui/Tape";

const PORTRAIT = "/images/davide-about-profile.webp";

interface HeroSectionProps {
  /** The flagship project, named in the lead as the proof of the headline. */
  flagship?: { slug: string; title: string; href: string } | null;
}

// The home hero (docs/brand.md, "Site"): display headline with the page's one
// marker on "security", the lead naming the flagship project, one ink button to
// what I build and one text link to what I write, and the portrait in black and
// white, whose colour comes back under the pointer (BrushPhoto).
export function HeroSection({ flagship }: HeroSectionProps) {
  return (
    <section className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-6 md:pt-14">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-12 lg:gap-[72px] items-start">
        <div className="flex flex-col gap-7">
          <h1 className="m-0 font-sans font-bold text-fg text-[44px] sm:text-[64px] lg:text-display leading-[0.98] tracking-[-0.045em]">
            I build AI agents for {/* The marked word is the way into the topic's own page. */}
            <a
              href="/ai-security"
              className="text-fg no-underline hover:text-accent transition-colors duration-150"
            >
              <Marker>security</Marker>
            </a>
            , and the tools I need along the way.
          </h1>
          {/* The headline says what I build; the lead names it. */}
          <p className="m-0 font-sans text-[19px] sm:text-lead leading-[1.5] text-fg-muted">
            Tech Lead at RedCarbon
            {flagship && (
              <>
                , and in the open I build{" "}
                <a
                  href={flagship.href}
                  {...eventAttributes(EVENTS.flagshipRepo, {
                    project: flagship.slug,
                    from: "home",
                  })}
                  className="text-fg border-b border-fg no-underline hover:text-accent hover:border-accent transition-colors duration-150"
                >
                  {flagship.title}
                </a>
              </>
            )}
            . I write mostly Go, and I share everything I learn.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink variant="primary" size="lg" href="/projects">
              See what I build
            </ButtonLink>
            <ButtonLink variant="link" size="lg" href="/blog">
              Read the writing
            </ButtonLink>
          </div>
        </div>

        <figure className="relative m-0 lg:mt-1.5 w-full max-w-[300px] lg:max-w-[340px] aspect-[1020/1464]">
          <Image
            src={PORTRAIT}
            alt="Davide at a lectern giving a talk, laptop covered in community stickers"
            fill
            priority
            sizes="340px"
            className="object-cover object-[50%_20%] grayscale contrast-[1.05]"
          />
          <BrushPhoto src={PORTRAIT} focusY={0.2} />
          <Tape size="lg" tilt={0} className="absolute -left-3 lg:-left-[26px] bottom-[30px]">
            That&apos;s me, mid-talk
          </Tape>
        </figure>
      </div>
    </section>
  );
}
