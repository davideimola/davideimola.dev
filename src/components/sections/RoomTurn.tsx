"use client";

// One room, two sides: it starts from behind the lectern, where a speaker stands,
// and turns as it crosses the screen until it is seen from behind the chairs,
// where an organiser does. Reduced motion, or no WebGL, leaves the drawing.
import type { Drawing } from "@davideimola/brand/objects";
import { useCallback, useRef } from "react";
import { DrawnThing } from "../ui/DrawnThing";
import { useScrollStage } from "./use-scroll-stage";

interface RoomTurnProps {
  /** `drawRoom(chairs)`, drawn on the server. */
  drawing: Drawing;
  size: { width: number; height: number };
  chairs: number;
}

export function RoomTurn({ drawing, size, chairs }: RoomTurnProps) {
  const box = useRef<HTMLDivElement>(null);
  const load = useCallback(
    () =>
      import("../../drawings/room-stage").then(
        ({ startRoom }) =>
          (el: HTMLElement, onReady: () => void, progress: () => number) =>
            startRoom(el, chairs, onReady, progress)
      ),
    [chairs]
  );
  const live = useScrollStage(box, load, 0.74, 0.42);
  return (
    <div
      ref={box}
      role="img"
      aria-label={`A room with a lectern and ${chairs} chairs, one for every talk`}
      className="relative w-full"
    >
      <DrawnThing
        drawing={drawing}
        size={size}
        className={`w-full h-auto ${live ? "invisible" : ""}`}
      />
    </div>
  );
}
