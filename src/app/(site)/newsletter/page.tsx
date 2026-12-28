import type { Metadata } from "next";
import { DrawnThing } from "../../../components/ui/DrawnThing";
import { Marker } from "../../../components/ui/Marker";
import { SubscribeForm } from "../../../components/ui/SubscribeForm";
import { Tape } from "../../../components/ui/Tape";
import { drawLetter, LETTER } from "../../../drawings/letter";
import { formatDayMonthYear } from "../../../lib/dates";
import { getAllIssues, issueTitle } from "../../../lib/newsletter";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";

const DESCRIPTION =
  "What actually happened: what I found, tried, built and killed. Sent when I have something to say.";

export const metadata: Metadata = {
  title: "Newsletter",
  description: DESCRIPTION,
  openGraph: {
    title: "Newsletter · Davide Imola",
    description: DESCRIPTION,
    url: "https://davideimola.dev/newsletter",
    images: [
      {
        url: ogImageUrl({
          title: "Newsletter",
          category: "newsletter",
          path: "/newsletter",
          lead: DESCRIPTION,
        }),
        ...OG_SIZE,
      },
    ],
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function NewsletterPage() {
  const issues = getAllIssues();

  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-14">
      <header className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10 lg:gap-20 lg:items-center">
        <div className="flex flex-col gap-6">
          <Tape tilt={0}>Newsletter</Tape>
          <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[68px] leading-[1] tracking-[-0.045em]">
            What <Marker>actually</Marker> happened.
          </h1>
          <p className="m-0 font-sans text-[18px] sm:text-[21px] leading-[1.55] text-fg-muted max-w-[660px]">
            What I found, what I tried, what I built and what I killed. It comes when I have
            something to say, and it is never a list of links I liked.
          </p>
          <SubscribeForm
            mode="full"
            className="mt-3 max-w-[620px]"
            note="No schedule, no tracking. Unsubscribe from any issue."
          />
        </div>
        <DrawnThing
          drawing={drawLetter()}
          size={LETTER}
          className="w-full max-w-[280px] lg:max-w-none h-auto"
        />
      </header>

      <section className="mt-16 md:mt-20 flex flex-col">
        <div className="flex items-center justify-between pb-[18px]">
          <Tape as="h2" tilt={1}>
            Issues
          </Tape>
          <span className="font-mono text-[13px] text-fg-subtle">{issues.length} so far</span>
        </div>
        {issues.map((issue, i) => (
          <a
            key={issue.slug}
            href={`/newsletter/${issue.slug}`}
            className={`group grid grid-cols-[64px_minmax(0,1fr)] md:grid-cols-[120px_minmax(0,1fr)_160px] gap-x-5 md:gap-x-8 gap-y-2 items-start py-7 border-b border-border no-underline ${
              i === 0 ? "border-t border-t-rule" : ""
            }`}
          >
            <span className="font-sans font-bold text-[40px] md:text-[56px] leading-[0.9] tracking-[-0.05em] text-fg">
              {pad(issue.issue)}
            </span>
            <span className="flex flex-col gap-2.5">
              <span className="font-sans font-bold text-[22px] md:text-[28px] leading-[1.15] tracking-[-0.03em] text-fg group-hover:text-accent transition-colors duration-150">
                {issueTitle(issue.subject)}
              </span>
              <span className="font-sans text-[17px] md:text-[18px] leading-[1.55] text-fg-muted">
                {issue.previewText}
              </span>
            </span>
            <span className="col-start-2 md:col-start-3 font-mono text-[14px] text-fg-subtle md:text-right md:pt-1.5">
              {formatDayMonthYear(issue.date)}
            </span>
          </a>
        ))}
      </section>
    </div>
  );
}
