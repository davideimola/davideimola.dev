"use client";

// Argus has a hundred eyes: the cover draws itself like
// any other (DrawnCover), then wakes up. The fan folds and opens once, and from
// then on it turns and looks at the pointer, or the finger. Nothing runs while
// nothing moves. Reduced motion, or no WebGL, leaves the drawing.
import { type ReactNode, useEffect, useRef, useState } from "react";

const DRAWN = 1700; // draw.css, the red detail included

export function ArgusEyes({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const drawing = ref.current?.querySelector<HTMLElement>(".draw");
    if (!drawing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stop: (() => void) | null = null;
    const wake = () => {
      if (timer || !drawing.hasAttribute("data-drawn")) return;
      const stage = import("../../drawings/argus-stage");
      timer = setTimeout(async () => {
        const { startArgus } = await stage;
        if (!gone) stop = startArgus(drawing, () => setLive(true));
      }, DRAWN);
    };
    const observer = new MutationObserver(wake);
    observer.observe(drawing, { attributes: true, attributeFilter: ["data-drawn"] });
    wake();
    return () => {
      gone = true;
      observer.disconnect();
      clearTimeout(timer);
      stop?.();
      setLive(false);
    };
  }, []);

  return (
    <div ref={ref} className={live ? "[&_.draw>div]:invisible" : ""}>
      {children}
    </div>
  );
}
