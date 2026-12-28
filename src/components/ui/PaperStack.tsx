"use client";

// The posts' covers as a pile of real sheets. The sheet
// on top is the post being pointed at: the others peel out of its way.
import { useEffect, useRef, useState } from "react";
import { darkCover } from "../../lib/covers";
import { clamp01, damp, easeInOut } from "../../lib/easing";
import { PostCover } from "./PostCover";

const W = 1600;
const H = 900;

export function PaperStack({
  covers,
  active,
  className = "",
}: {
  covers: string[];
  active: number;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  const select = useRef<(i: number) => void>(() => {});
  const wanted = useRef(active);
  const [live, setLive] = useState(false);
  const key = covers.join("|");

  useEffect(() => {
    wanted.current = active;
    select.current(active);
  }, [active]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    let cancelled = false;
    let cleanup = () => {};
    const files = key.split("|");
    (async () => {
      const THREE = await import("three");
      const { createStage } = await import("@davideimola/brand/objects/live");
      if (cancelled || !host.current) return;
      const el = host.current;

      const image = (src: string) =>
        new Promise<HTMLImageElement>((ok, no) => {
          const im = new Image();
          im.onload = () => ok(im);
          im.onerror = no;
          im.src = src;
        });

      const step = W / 62;
      const COLS = 48;
      const ROWS = Math.round((48 * H) / W);
      const base = new THREE.PlaneGeometry(W, H, COLS, ROWS);
      const flat = Float32Array.from(base.attributes.position.array);

      const sheets = files.map((src, i) => {
        const geo = base.clone();
        geo.setAttribute(
          "color",
          new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3)
        );
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const map = new THREE.CanvasTexture(canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        const face = new THREE.MeshBasicMaterial({ map, vertexColors: true, transparent: true });
        const back = new THREE.MeshBasicMaterial({
          vertexColors: true,
          side: THREE.BackSide,
          transparent: true,
        });
        const mesh = new THREE.Group();
        mesh.add(new THREE.Mesh(geo, face), new THREE.Mesh(geo, back));
        return { src, geo, canvas, map, face, back, mesh, rank: i, z: -i * 30, peel: 0 };
      });

      // Curl past a slanted fold: the sheet wraps a cylinder, then lies back over itself.
      const R = Math.min(W, H) / 6;
      const dir = new THREE.Vector2(-1, -0.34).normalize();
      const reach = (W / 2) * -dir.x + (H / 2) * -dir.y;
      const bend = (geo: InstanceType<typeof THREE.PlaneGeometry>, t: number) => {
        const p = geo.attributes.position;
        const c = geo.attributes.color;
        const fold = reach - t * reach * 2.25;
        for (let i = 0; i < p.count; i++) {
          const x = flat[i * 3];
          const y = flat[i * 3 + 1];
          const d = x * dir.x + y * dir.y - fold;
          let along = 0;
          let z = 0;
          let shade = 1;
          if (d > 0) {
            const a = Math.min(d / R, Math.PI);
            const over = Math.max(0, d - Math.PI * R);
            along = R * Math.sin(a) - over - d;
            z = R * (1 - Math.cos(a));
            shade = 1 - 0.13 * Math.sin(a);
          }
          p.setXYZ(i, x + along * dir.x, y + along * dir.y, z);
          c.setXYZ(i, shade, shade, shade);
        }
        p.needsUpdate = true;
        c.needsUpdate = true;
      };

      const place = (sh: (typeof sheets)[number]) => {
        // Straight sheets, only offset: nothing on this site is tilted but the tape.
        sh.mesh.position.set(sh.rank * step, -sh.rank * step, sh.z);
      };

      const paint = async () => {
        const css = getComputedStyle(document.documentElement);
        const v = (n: string) => css.getPropertyValue(n).trim();
        const dark = new THREE.Color(v("--di-bg")).getHSL({ h: 0, s: 0, l: 0 }).l < 0.5;
        await Promise.all(
          sheets.map(async (sh) => {
            const im = await image((dark && darkCover(sh.src)) || sh.src);
            const g = sh.canvas.getContext("2d");
            if (!g) return;
            const k = Math.max(W / im.naturalWidth, H / im.naturalHeight);
            const iw = im.naturalWidth * k;
            const ih = im.naturalHeight * k;
            g.globalCompositeOperation = "source-over";
            g.drawImage(im, (W - iw) / 2, (H - ih) * 0.2, iw, ih);
            g.strokeStyle = v("--di-rule");
            g.lineWidth = 5;
            g.strokeRect(2.5, 2.5, W - 5, H - 5);
            sh.map.needsUpdate = true;
            sh.back.color.set(v("--di-surface-inline"));
          })
        );
        stage?.wake();
        setLive(true);
      };

      const stage = createStage(
        el,
        { w: W, h: H },
        (dt) => {
          let moving = false;
          for (const sh of sheets) {
            // A sheet that has to go peels off, then slips to the bottom of the pile.
            if (sh.peel > 0) {
              sh.peel = Math.min(1, sh.peel + dt / 0.42);
              bend(sh.geo, easeInOut(sh.peel) * 1.05);
              sh.z = 200;
              if (sh.peel >= 1) {
                sh.peel = 0;
                bend(sh.geo, 0);
                sh.z = -sh.rank * 30;
              }
              moving = true;
            } else {
              const to = -sh.rank * 30;
              sh.z = to;
              const m = sh.mesh.position;
              const tx = sh.rank * step;
              const ty = -sh.rank * step;
              m.set(damp(m.x, tx, 9, dt), damp(m.y, ty, 9, dt), to);
              if (Math.abs(m.x - tx) + Math.abs(m.y - ty) > 0.3) moving = true;
            }
            sh.mesh.position.z = sh.z;
            sh.mesh.renderOrder = sh.peel > 0 ? 100 : -sh.rank;
            for (const c of sh.mesh.children) c.renderOrder = sh.mesh.renderOrder;
            // It is gone before it lands on anything else.
            sh.face.opacity = sh.back.opacity = 1 - clamp01((sh.peel - 0.6) / 0.4);
          }
          return moving;
        },
        () => void paint(),
        0.4
      );
      if (!stage) return;
      for (const sh of sheets) {
        place(sh);
        stage.scene.add(sh.mesh);
      }

      select.current = (i) => {
        const next = sheets[i];
        if (!next || next.rank === 0) return;
        const order = [...sheets].sort((a, b) => a.rank - b.rank);
        const top = order[0];
        // The wanted sheet comes up under the top one, which peels away.
        const rest = order.filter((o) => o !== next && o !== top);
        [next, ...rest, top].forEach((o, r) => {
          o.rank = r;
        });
        if (!stage.reduced) {
          for (const o of sheets) {
            if (o !== top && o.peel > 0) {
              o.peel = 0;
              bend(o.geo, 0);
            }
          }
          top.peel = 0.001;
          bend(next.geo, 0);
        }
        stage.wake();
      };
      select.current(wanted.current);
      cleanup = () => {
        select.current = () => {};
        for (const sh of sheets) sh.map.dispose();
        stage.dispose();
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [key]);

  return (
    <div ref={host} aria-hidden="true" className={`relative ${className}`}>
      {(still || !live) && <PostCover src={covers[active]} alt="" />}
    </div>
  );
}
