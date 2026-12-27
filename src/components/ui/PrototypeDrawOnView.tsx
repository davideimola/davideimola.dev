"use client";

// PROTOTYPE, throwaway: sets data-drawn once in view, like DrawnFigure.
import { useEffect, useRef } from "react";

export function DrawOnView({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-drawn", "");
        io.disconnect();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`draw ${className}`}>
      {children}
    </div>
  );
}
