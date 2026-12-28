"use client";

// Laid over a black and white portrait: it takes its colour back under a rough
// brush, the marker's own gesture, and dries to black and white when the brush
// rests. Plain 2D canvas, no three.js. Reduced motion leaves the photo alone.
import { useEffect, useRef } from "react";

const SEEN = "brush-seen";

export function BrushPhoto({
  src,
  focusY,
}: {
  src: string;
  /** The vertical object-position of the photo under it, 0 to 1. */
  focusY: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const g = canvas?.getContext("2d");
    if (!canvas || !host || !g) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mask = document.createElement("canvas");
    const m = mask.getContext("2d");
    if (!m) return;
    const img = new Image();
    img.src = src;
    const dpr = Math.min(devicePixelRatio, 2);
    const resize = () => {
      canvas.width = mask.width = host.clientWidth * dpr;
      canvas.height = mask.height = host.clientHeight * dpr;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // A flat brush: the same bristles for the whole stroke, some of them dry.
    const bristles = Array.from({ length: 34 }, (_, i) => ({
      at: (i / 33 - 0.5) * 2,
      w: 2 + Math.random() * 4.5,
      ink: Math.random() < 0.16 ? 0.25 : 1,
    }));
    let last: { x: number; y: number } | null = null;
    let lastMove = 0;
    let wet = 0;
    let raf = 0;
    let prev = 0;

    const stroke = (x: number, y: number) => {
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const d = Math.hypot(dx, dy);
        if (d < 2) return;
        // The brush is held at a slant, so it covers ground in every direction.
        const half = 54;
        const ax = 0.42;
        const ay = 0.91;
        m.lineCap = "round";
        for (const b of bristles) {
          m.strokeStyle = `rgba(0,0,0,${b.ink})`;
          m.lineWidth = b.w * dpr;
          const ox = b.at * half * ax;
          const oy = b.at * half * ay;
          const jitter = (Math.random() - 0.5) * 3;
          m.beginPath();
          m.moveTo((last.x + ox) * dpr, (last.y + oy) * dpr);
          m.lineTo((x + ox + jitter) * dpr, (y + oy) * dpr);
          m.stroke();
        }
      }
      last = { x, y };
      lastMove = performance.now();
      wet = 1;
      wake();
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(now - (prev || now), 50);
      prev = now;
      if (now - lastMove > 900) {
        m.globalCompositeOperation = "destination-out";
        m.fillStyle = `rgba(0,0,0,${Math.min(1, dt / 260)})`;
        m.fillRect(0, 0, mask.width, mask.height);
        m.globalCompositeOperation = "source-over";
        wet -= dt / 1500;
        if (wet <= 0) m.clearRect(0, 0, mask.width, mask.height);
      }
      const { width: w, height: h } = canvas;
      g.globalCompositeOperation = "source-over";
      g.clearRect(0, 0, w, h);
      if (img.complete && img.naturalWidth) {
        g.drawImage(mask, 0, 0);
        g.globalCompositeOperation = "source-in";
        const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const iw = img.naturalWidth * k;
        const ih = img.naturalHeight * k;
        g.drawImage(img, (w - iw) / 2, (h - ih) * focusY, iw, ih);
      }
      if (wet > 0) wake();
      else prev = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // One pass by itself, once, so a phone sees it and a mouse learns it.
    let auto = 0;
    const intro = () => {
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - t0) / 1100, 1);
        const w = host.clientWidth;
        const h = host.clientHeight;
        const rows = 3;
        const at = t * rows;
        const row = Math.min(Math.floor(at), rows - 1);
        const u = at - row;
        stroke(w * (row % 2 ? 1 - u : u) * 0.9 + w * 0.05, h * (0.14 + row * 0.15 + u * 0.05));
        if (t < 1) auto = requestAnimationFrame(step);
        else last = null;
      };
      auto = requestAnimationFrame(step);
    };
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN);
      sessionStorage.setItem(SEEN, "1");
    } catch {}
    const timer = seen ? 0 : setTimeout(() => img.decode().then(intro, () => {}), 700);

    const move = (e: PointerEvent) => {
      cancelAnimationFrame(auto);
      const r = host.getBoundingClientRect();
      stroke(e.clientX - r.left, e.clientY - r.top);
    };
    const leave = () => {
      last = null;
    };
    // A finger paints sideways; up and down still scrolls the page.
    host.style.touchAction = "pan-y";
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerenter", leave);
    host.addEventListener("pointerleave", leave);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(auto);
      ro.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerenter", leave);
      host.removeEventListener("pointerleave", leave);
    };
  }, [src, focusY]);

  // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas without tabindex is not focusable
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
}
