"use client";

import type { Drawing } from "@davideimola/brand/objects";
import { Card } from "../../../components/ui/Card";
import { DrawnThing } from "../../../components/ui/DrawnThing";

// The sealed envelope leaves the top of its box empty, hence the negative margin.
/** The box of `drawLetter`, stated here: importing it would bring three.js to the browser. */
const BOX = { width: 300, height: 256 };

/** What takes the form's place once the message is gone. */
export function MessageSent({ envelope }: { envelope: Drawing }) {
  return (
    <Card tape="Message sent" hoverable={false} className="max-w-[640px]">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
        <DrawnThing drawing={envelope} size={BOX} className="-mt-9 w-[150px] h-auto shrink-0" />
        <div className="flex flex-col gap-3" role="status">
          <p className="m-0 font-sans text-[17px] text-fg-body">
            Thanks. I'll get back to you as soon as I can.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="self-start font-mono text-[13px] text-fg border-b border-fg hover:text-accent hover:border-accent cursor-pointer"
          >
            Send another
          </button>
        </div>
      </div>
    </Card>
  );
}
