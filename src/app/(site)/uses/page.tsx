import type { Metadata } from "next";
import { Marker } from "../../../components/ui/Marker";
import { PrototypeSwitcher } from "../../../components/ui/PrototypeSwitcher";
import { Tape } from "../../../components/ui/Tape";
import { type DeskThing, drawAlone, drawDesk } from "../../../drawings/desk";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";
import { DEV_STACK, type Group, HARDWARE, SOFTWARE } from "./prototype-data";
import { VariantA, VariantB, VariantD } from "./prototype-desk";
import { VariantC } from "./prototype-parts";

const DESCRIPTION = "Hardware, software, and tools I use daily to build and think.";

export const metadata: Metadata = {
  title: "Uses",
  description: DESCRIPTION,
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

// Hand-written: change it with the lists below.
const LAST_UPDATED = "November 2026";

function ItemList({ groups }: { groups: Group[] }) {
  return (
    <>
      {groups.map((group) => (
        <div key={group.category} className="flex flex-col gap-3.5">
          <span className="font-mono text-[12px] text-fg-subtle mt-1.5">{group.category}</span>
          {group.items.map((item, i) => (
            <div
              key={item.name}
              className={`flex flex-col gap-0.5 ${
                i < group.items.length - 1 ? "pb-3 border-b border-border" : "pb-3"
              }`}
            >
              <span className="font-sans font-semibold text-[16px] text-fg">{item.name}</span>
              {item.description && (
                <span className="font-sans text-[14px] leading-[1.45] text-fg-muted">
                  {item.description}
                </span>
              )}
              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[12px] text-fg-subtle underline underline-offset-2 hover:text-accent"
                >
                  {item.href.replace(/^https:\/\//, "")}
                </a>
              )}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

function Today() {
  // The pull quote is the desk's oldest tool, read from the list rather than restated.
  const paper = HARDWARE.flatMap((g) => g.items).find((i) => i.name === "Paper and pen");
  const half = Math.ceil(HARDWARE.length / 2);

  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-10">
      <header className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-16 items-end">
        <div className="flex flex-col gap-5">
          <Tape tilt={0}>Uses</Tape>
          <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
            What's on the <Marker>desk.</Marker>
          </h1>
          <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
            Hardware, software, and tools I use daily to build and think.
          </p>
          <p className="m-0 font-mono text-[14px] text-fg-subtle">Updated {LAST_UPDATED}</p>
        </div>
        {paper && (
          <p className="relative m-0 pl-5 font-sans font-semibold text-[20px] sm:text-[22px] leading-[1.3] tracking-[-0.02em] text-fg">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[9px] w-[9px] h-[9px] bg-fg rounded-[2px]"
            />
            {paper.name}: {paper.description.charAt(0).toLowerCase()}
            {paper.description.slice(1)}
          </p>
        )}
      </header>

      <section className="mt-10 pt-7 border-t border-rule grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
        <div className="flex flex-col gap-3.5">
          <Tape as="h2" tilt={1}>
            Hardware
          </Tape>
          <ItemList groups={HARDWARE.slice(0, half)} />
        </div>
        <div className="flex flex-col gap-3.5 lg:pt-[37px]">
          <ItemList groups={HARDWARE.slice(half)} />
        </div>
        <div className="flex flex-col gap-3.5">
          <Tape as="h2" tilt={2}>
            Software
          </Tape>
          <ItemList groups={SOFTWARE} />
        </div>
      </section>

      <Stack />
    </div>
  );
}

function Stack() {
  return (
    <section className="mt-11 pt-6 border-t border-rule grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-6 md:gap-14">
      <Tape as="h2" tilt={0} className="self-start">
        The stack
      </Tape>
      <dl className="m-0 grid grid-cols-[110px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)] gap-x-6 gap-y-2.5 font-sans text-[16px] text-fg">
        {DEV_STACK.map((row) => (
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
  );
}

const VARIANTS = [
  { key: "D", name: "A and B together" },
  { key: "A", name: "The desk is the page" },
  { key: "B", name: "Walk round the desk" },
  { key: "C", name: "Opinions first" },
  { key: "today", name: "As it is now" },
];

// PROTOTYPE: three pages around a drawn desk, on /uses?variant=.
export default async function UsesPage({
  searchParams,
}: {
  searchParams: Promise<{ variant?: string }>;
}) {
  const { variant = "D" } = await searchParams;
  const alone = Object.fromEntries(
    (["monitor", "keyboard", "mouse", "laptop", "paper"] as DeskThing[]).map((t) => [
      t,
      drawAlone(t),
    ])
  );
  return (
    <>
      {variant === "D" && <VariantD parts={drawDesk()} updated={LAST_UPDATED} stack={<Stack />} />}
      {variant === "A" && <VariantA parts={drawDesk()} updated={LAST_UPDATED} stack={<Stack />} />}
      {variant === "B" && <VariantB parts={drawDesk()} updated={LAST_UPDATED} stack={<Stack />} />}
      {variant === "C" && <VariantC alone={alone} updated={LAST_UPDATED} stack={<Stack />} />}
      {variant === "today" && <Today />}
      <PrototypeSwitcher variants={VARIANTS} />
    </>
  );
}
