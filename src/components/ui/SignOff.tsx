import { SOCIAL_PROFILES } from "../../lib/social";
import { Mark } from "./BrandMark";
import { SubscribeForm } from "./SubscribeForm";
import { Tape } from "./Tape";

// The sign-off under every post, after the comments (docs/adr/0008-*): who
// wrote it, then the newsletter, in one card, so the bio is the reason to
// subscribe instead of a block of its own. Same card as SubscribeCTA.
export function SignOff() {
  return (
    <section className="relative mt-14 bg-surface border border-border px-[18px] pt-8 pb-6 sm:px-8 sm:pt-10 sm:pb-8">
      <Tape tilt={1} className="absolute -left-1.5 sm:-left-2.5 -top-3.5">
        Newsletter
      </Tape>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-[56px] h-[56px] rounded-full bg-fg text-bg flex items-center justify-center shrink-0">
          <Mark cut="m" size={40} title="Davide Imola" />
        </div>
        <p className="m-0 font-sans text-[15px] sm:text-[16px] leading-snug text-fg-muted">
          <span className="font-bold text-fg">Davide Imola</span>, Tech Lead at RedCarbon. I build
          AI agents for security, and I write mostly Go.
        </p>
      </div>
      <h2 className="m-0 font-sans font-bold text-fg text-[24px] sm:text-[30px] leading-[1.1] tracking-[-0.035em]">
        Everything I learn, I share. Some of it by email.
      </h2>
      <p className="mt-2.5 mb-5 font-sans text-[16px] sm:text-[18px] leading-[1.55] text-fg-body">
        What actually happened: what I found, tried, built and killed. Sent when I have something to
        say.
      </p>
      <SubscribeForm mode="inline" label={null} field="bg" />
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px]">
        <a
          href="/newsletter"
          className="text-fg-subtle no-underline hover:text-accent transition-colors duration-150"
        >
          Past issues
        </a>
        {SOCIAL_PROFILES.map((social) => (
          <a
            key={social.url}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-subtle no-underline hover:text-accent transition-colors duration-150"
          >
            {social.label}
          </a>
        ))}
      </div>
    </section>
  );
}
