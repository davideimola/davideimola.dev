"use client";

// Argus on the home: one drawing that changes as it crosses the screen, from a
// close look at the one red eye to the open fan, which then looks at the pointer
// (argus-stage). It takes the room of a picture and no more: nothing is held or
// skipped. Reduced motion, or no WebGL, leaves the drawing, open.
import { useRef } from "react";
import { useScrollStage } from "./use-scroll-stage";

const loadArgus = () => import("../../drawings/argus-stage").then((m) => m.startArgus);

interface ArgusFanProps {
  /** The prepared cover and its night twin, for whoever does not get the canvas. */
  light: string;
  dark: string | null;
  alt: string;
}

export function ArgusFan({ light, dark, alt }: ArgusFanProps) {
  const box = useRef<HTMLDivElement>(null);
  // Closed low on the screen, open just above the centre.
  const live = useScrollStage(box, loadArgus, 0.85, 0.42);

  const still = "absolute inset-0 [&>svg]:w-full [&>svg]:h-full";
  return (
    <div
      ref={box}
      role="img"
      aria-label={alt}
      data-drawn=""
      className="draw relative w-full aspect-video overflow-hidden border border-border"
    >
      <div className={live ? "invisible" : ""}>
        <div
          aria-hidden="true"
          className={`${still} ${dark ? "dark:hidden" : ""}`}
          // biome-ignore lint/security/noDangerouslySetInnerHtml: the site's own cover SVG from public/, prepared by prepareDrawSvg
          dangerouslySetInnerHTML={{ __html: light }}
        />
        {dark && (
          <div
            aria-hidden="true"
            className={`${still} hidden dark:block`}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: as above, the night twin
            dangerouslySetInnerHTML={{ __html: dark }}
          />
        )}
      </div>
    </div>
  );
}
