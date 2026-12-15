"use client";

// PROTOTYPE (branch prototype/devto-comments): throwaway, do not merge.
// Floating pill that cycles ?variant= with the arrows or ← →. Dev only.

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

export function PrototypeSwitcher({ variants }: { variants: { key: string; name: string }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const current = params.get("variant") ?? variants[0].key;
  const index = Math.max(
    0,
    variants.findIndex((v) => v.key === current)
  );

  const go = useCallback(
    (step: number) => {
      const next = variants[(index + step + variants.length) % variants.length];
      const p = new URLSearchParams(params.toString());
      p.set("variant", next.key);
      router.replace(`${pathname}?${p.toString()}`, { scroll: false });
    },
    [index, params, pathname, router, variants]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, [contenteditable]")) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  if (process.env.NODE_ENV === "production") return null;

  const v = variants[index];
  return (
    <div
      style={{ fontFamily: "ui-monospace, monospace" }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 rounded-full bg-[#111] text-white px-4 py-2 text-[13px] shadow-[0_8px_30px_rgba(0,0,0,0.35)] ring-2 ring-[#ff00aa]"
    >
      <button type="button" onClick={() => go(-1)} aria-label="Previous variant">
        ←
      </button>
      <span>
        PROTOTYPE · {v.key} ({v.name})
      </span>
      <button type="button" onClick={() => go(1)} aria-label="Next variant">
        →
      </button>
    </div>
  );
}
