import { type RefObject, useEffect, useState } from "react";
import { clamp01 } from "../../lib/easing";

/** Starts a live drawing in `el`; null without WebGL. Returns how to stop it. */
export type StartStage = (
  el: HTMLElement,
  onReady: () => void,
  progress: () => number
) => (() => void) | null;

/**
 * A drawing that goes from 0 to 1 as its middle crosses the screen, from `from`
 * down to `to` (parts of the screen's height, from the top). Nothing is held or
 * skipped. True once the canvas is up; it stays false, and the plain drawing
 * stays, under reduced motion or without WebGL. `load` must not change.
 */
export function useScrollStage(
  ref: RefObject<HTMLElement | null>,
  load: () => Promise<StartStage>,
  from: number,
  to: number
): boolean {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    let stop: (() => void) | null = null;

    // From wherever the page opens with it, when that is already higher.
    const progress = () => {
      const r = el.getBoundingClientRect();
      const middle = r.top + r.height / 2;
      const start = Math.min(innerHeight * from, middle + scrollY);
      const end = Math.min(innerHeight * to, start - 200);
      return clamp01((start - middle) / (start - end));
    };

    // Ready before it is on screen, so nobody sees the drawing swap.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load().then((start) => {
          if (!gone) stop = start(el, () => setLive(true), progress);
        });
      },
      { rootMargin: "800px 0px" }
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      stop?.();
      setLive(false);
    };
  }, [ref, load, from, to]);

  return live;
}
