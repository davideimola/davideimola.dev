// PROTOTYPE C: the few choices with an opinion behind them, each with its thing;
// everything else in one dense index.
import type { Drawing } from "@davideimola/brand/objects";
import type { ReactNode } from "react";
import { DrawnThing } from "../../../components/ui/DrawnThing";
import { Marker } from "../../../components/ui/Marker";
import { Tape } from "../../../components/ui/Tape";
import type { DeskThing } from "../../../drawings/desk";
import { HARDWARE, SOFTWARE } from "./prototype-data";

const PICKS: { thing: DeskThing; names: string[] }[] = [
  { thing: "monitor", names: ["Claude Code", "T3 Code"] },
  { thing: "keyboard", names: ["Kinesis Freestyle Edge"] },
  { thing: "mouse", names: ["ProtoArc EM11"] },
  { thing: "laptop", names: ["Slidev", "Trilium"] },
  { thing: "paper", names: ["Paper and pen"] },
];
const groups = [...HARDWARE, ...SOFTWARE];
const all = groups.flatMap((g) => g.items);
const chosen = new Set(PICKS.flatMap((p) => p.names));

export function VariantC({
  alone,
  updated,
  stack,
}: {
  alone: Record<string, Drawing>;
  updated: string;
  stack: ReactNode;
}) {
  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10">
      <header className="flex flex-col gap-5">
        <Tape tilt={0}>Uses</Tape>
        <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
          What's on the <Marker>desk.</Marker>
        </h1>
        <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
          Hardware, software, and tools I use daily to build and think.
        </p>
        <p className="m-0 font-mono text-[14px] text-fg-subtle">Updated {updated}</p>
      </header>

      <section className="mt-12 border-t border-rule">
        {PICKS.map((pick, i) => (
          <div
            key={pick.thing}
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center py-10 md:py-14 border-b border-border ${
              i % 2 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <DrawnThing
              drawing={alone[pick.thing]}
              size={120}
              className="w-[220px] md:w-[320px] h-auto mx-auto"
            />
            <div className="flex flex-col gap-7">
              {pick.names.map((name) => {
                const item = all.find((it) => it.name === name);
                return (
                  item && (
                    <div key={name} className="flex flex-col gap-2">
                      <h2 className="m-0 font-sans font-bold text-[26px] md:text-[32px] leading-[1.1] tracking-[-0.035em] text-fg">
                        {item.name}
                      </h2>
                      <p className="m-0 font-sans text-[17px] md:text-[18px] leading-[1.55] text-fg-body">
                        {item.description}
                      </p>
                    </div>
                  )
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-14 grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-6 md:gap-14">
        <Tape as="h2" tilt={1} className="self-start">
          The rest
        </Tape>
        <ul className="m-0 p-0 list-none border-t border-rule">
          {groups.flatMap((g) =>
            g.items
              .filter((item) => !chosen.has(item.name))
              .map((item) => (
                <li
                  key={item.name}
                  className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-8 gap-y-1 py-3 border-b border-border"
                >
                  <span className="font-sans font-semibold text-[15px] text-fg">{item.name}</span>
                  <span className="font-sans text-[14px] leading-[1.5] text-fg-muted">
                    {item.description}
                  </span>
                </li>
              ))
          )}
        </ul>
      </section>
      {stack}
    </div>
  );
}
