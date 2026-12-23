"use client";

// PROTOTYPE, throwaway: the floating bar that flips between ?variant= values.
// Never rendered in production builds.
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

interface Props {
  variants: { key: string; name: string }[];
}

export function PrototypeSwitcher({ variants }: Props) {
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
      const search = new URLSearchParams(params.toString());
      search.set("variant", next.key);
      router.replace(`${pathname}?${search.toString()}#organising`, { scroll: false });
    },
    [index, params, pathname, router, variants]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, [contenteditable]")) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  if (process.env.NODE_ENV === "production") return null;

  const v = variants[index];
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 rounded-full bg-[#111] text-white px-2 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.35)] font-mono text-[13px]">
      <button
        type="button"
        onClick={() => go(-1)}
        className="w-8 h-8 rounded-full hover:bg-white/15"
      >
        ←
      </button>
      <span className="min-w-[220px] text-center">
        {v.key} ({v.name})
      </span>
      <button
        type="button"
        onClick={() => go(1)}
        className="w-8 h-8 rounded-full hover:bg-white/15"
      >
        →
      </button>
    </div>
  );
}
