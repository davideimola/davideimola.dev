import type { Metadata } from "next";
import { DeskTour } from "../../../components/sections/DeskTour";
import { Marker } from "../../../components/ui/Marker";
import { Tape } from "../../../components/ui/Tape";
import { drawDesk } from "../../../drawings/desk";
import { pageAlternates } from "../../../lib/alternates";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";
import { HARDWARE, SOFTWARE, STACK, UPDATED } from "../../../lib/uses";

const DESCRIPTION = "Hardware, software, and tools I use daily to build and think.";

export const metadata: Metadata = {
  title: "Uses",
  description: DESCRIPTION,
  alternates: pageAlternates("/uses"),
  openGraph: {
    title: "Uses · Davide Imola",
    description: DESCRIPTION,
    url: "https://davideimola.dev/uses",
    images: [
      {
        url: ogImageUrl({ title: "Uses", category: "tools", path: "/uses", lead: DESCRIPTION }),
        ...OG_SIZE,
      },
    ],
  },
};

export default function UsesPage() {
  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10">
      <header className="flex flex-col gap-5">
        <Tape tilt={0}>Uses</Tape>
        <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
          What's on the <Marker>desk.</Marker>
        </h1>
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
            {DESCRIPTION}
          </p>
          <p className="m-0 font-mono text-[14px] text-fg-subtle">Updated {UPDATED}</p>
        </div>
      </header>

      <DeskTour parts={drawDesk()} items={HARDWARE} />

      <section className="mt-14 md:mt-20">
        <Tape as="h2" tilt={2}>
          On the screens
        </Tape>
        <ul className="m-0 mt-5 p-0 list-none border-t border-rule md:columns-2 gap-x-14">
          {SOFTWARE.map((tool) => (
            <li
              key={tool.name}
              className="break-inside-avoid flex flex-col gap-0.5 py-3.5 border-b border-border"
            >
              <span className="font-sans font-semibold text-[17px] leading-[1.3] text-fg">
                {tool.name}
              </span>
              <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">
                {tool.description}
              </span>
              {tool.href && (
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start font-mono text-[12px] text-fg-subtle underline underline-offset-2 hover:text-accent break-all"
                >
                  {tool.href.replace(/^https:\/\//, "")}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-11 pt-6 border-t border-rule grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-6 md:gap-14">
        <Tape as="h2" tilt={0} className="self-start">
          The stack
        </Tape>
        <dl className="m-0 grid grid-cols-[110px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)] gap-x-6 gap-y-2.5 font-sans text-[16px] text-fg">
          {STACK.map((row) => (
            <div key={row.category} className="contents">
              <dt className="font-mono text-[13px] text-fg-subtle pt-0.5">{row.category}</dt>
              <dd className="m-0">
                {row.items.map((item, i) => (
                  <span key={typeof item === "string" ? item : item.name}>
                    {i > 0 && " · "}
                    {typeof item === "string" ? (
                      item
                    ) : (
                      <>
                        {item.name}
                        {item.note && <span className="text-fg-subtle"> ({item.note})</span>}
                      </>
                    )}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
