import type { ReactNode } from "react";
import { formatDayMonth, formatMonth } from "../../lib/dates";
import type { DaySide } from "../../lib/home-cards";
import { Tape, type TapeTilt } from "../ui/Tape";
import { HOME_ROW_META } from "./home-styles";

// The further back, the smaller.
const SIZES = [
  "text-[56px] lg:text-[76px]",
  "text-[44px] lg:text-[56px]",
  "text-[34px] lg:text-[40px]",
];
const DATE =
  "font-sans font-bold leading-[0.86] tracking-[-0.06em] whitespace-nowrap group-hover:text-accent transition-colors duration-150";
const TITLE = "font-sans font-semibold text-fg";
// A phone has the days one under the other: two gone by are enough there.
const ON_PHONES = 2;

interface DaysProps extends DaySide {
  tape: string;
  tilt: TapeTilt;
  /** What to do about the day in the poster. */
  action: ReactNode;
  /** What the days add up to. */
  children: ReactNode;
}

// One side of TALKS & EVENTS told by its days: one as large as a poster, then
// back in time, smaller and in grey.
export function Days({ tape, tilt, lead, isNext, before, action, children }: DaysProps) {
  return (
    <div className="flex flex-col items-start min-w-0">
      <Tape as="h3" tilt={tilt}>
        {tape}
      </Tape>
      {lead && (
        <a
          href={`/sharing#${lead.slug}`}
          className="group mt-7 flex flex-col items-start gap-4 no-underline"
        >
          <time
            dateTime={lead.date}
            className={`${DATE} text-fg text-[120px] md:text-[124px] lg:text-[190px] -ml-[0.04em]`}
          >
            {lead.date.length > 7 ? formatDayMonth(lead.date) : formatMonth(lead.date)}
          </time>
          <span className="flex flex-col gap-2">
            <span
              className={`${TITLE} text-[28px] lg:text-[40px] leading-[1.1] tracking-[-0.03em]`}
            >
              {lead.title}
            </span>
            <span className={HOME_ROW_META}>
              {isNext ? "Next" : "Latest"} · {lead.meta} · {lead.date.slice(0, 4)}
              {lead.date.length <= 7 && ", day to be announced"}
            </span>
          </span>
        </a>
      )}
      <div className="mt-5">{action}</div>
      <ol className="mt-10 mb-0 p-0 list-none flex flex-col gap-7 lg:gap-6">
        {before.map((day, i) => (
          <li
            key={day.slug}
            className={`lg:min-h-[66px] lg:flex lg:items-end ${i >= ON_PHONES ? "max-md:hidden" : ""}`}
          >
            <a
              href={`/sharing#${day.slug}`}
              className="group flex flex-col lg:flex-row items-start lg:items-end gap-x-5 gap-y-2 no-underline"
            >
              <time
                dateTime={day.date}
                className={`${DATE} text-fg-subtle ${SIZES[Math.min(i, SIZES.length - 1)]} -ml-[0.03em]`}
              >
                {formatDayMonth(day.date)}
              </time>
              <span className="flex flex-col gap-0.5">
                <span
                  className={`${TITLE} text-[18px] lg:text-[17px] leading-[1.25] tracking-[-0.02em]`}
                >
                  {day.title}
                </span>
                <span className={HOME_ROW_META}>
                  {day.meta} · {day.date.slice(0, 4)}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="mt-9 flex flex-col items-start gap-3">{children}</div>
    </div>
  );
}
