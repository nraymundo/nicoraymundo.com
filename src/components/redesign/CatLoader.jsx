import { useEffect, useRef } from "react";
import frame1 from "../../assets/redesign/cat/1.png";
import frame2 from "../../assets/redesign/cat/2.png";
import frame3 from "../../assets/redesign/cat/3.png";
import frame4 from "../../assets/redesign/cat/4.png";
import frame5 from "../../assets/redesign/cat/5.png";
import frame6 from "../../assets/redesign/cat/6.png";
import frame7 from "../../assets/redesign/cat/7.png";
import frame8 from "../../assets/redesign/cat/8.png";

const sources = [
  frame1,
  frame2,
  frame3,
  frame4,
  frame5,
  frame6,
  frame7,
  frame8,
];

// Click and hold: an ASCII cat runs across the screen, then the site unlocks.
export default function CatLoader({ unlocked, onUnlock }) {
  const canvasRef = useRef(null);
  const hintRef = useRef(null);
  const onUnlockRef = useRef(onUnlock);
  onUnlockRef.current = onUnlock;

  useEffect(() => {
    const el = canvasRef.current;
    const hint = hintRef.current;
    const ctx = el.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shots = sources.map((src) => {
      const i = new Image();
      i.src = src;
      return i;
    });
    let raf = 0;
    const tone = () =>
      document.documentElement.dataset.theme === "dark"
        ? "242,242,242"
        : "0,0,0";

    const size = 15,
      cw = 8.4;
    // the picture uses a much finer grid than the background, for detail
    // phones get smaller characters, or there are too few of them to read the cat
    let fs = 7,
      fw = 4.2,
      phone = false;
    const ramp = " .:-=+*#%@";
    let w = 0,
      h = 0,
      cols = 0,
      rows = 0,
      frames = [],
      field = [],
      mx = -999,
      my = -999;
    let holding = false,
      done = false,
      charge = 0,
      last = 0;
    // sample the picture onto the character grid
    const build = () => {
      w = el.clientWidth;
      phone = w < 600;
      fs = phone ? 4 : 7;
      fw = fs * 0.6;
      const ratio = Math.min(window.devicePixelRatio || 1, phone ? 3 : 2);
      h = el.clientHeight;
      el.width = w * ratio;
      el.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cols = Math.ceil(w / cw);
      rows = Math.ceil(h / size);
      // sized so the longest stride (frame 8) spans most of the screen
      const shape = shots[0].height / shots[0].width;
      // on a phone the cat also takes most of the width
      const iw = Math.min(
        phone ? w * 0.92 : (w * 0.7 * shots[0].width) / 1080,
        (h * 0.6) / shape,
      );
      const ih = iw * shape;
      const left = (w - iw) / 2,
        top = (h - ih) / 2;
      const nx = Math.ceil(iw / fw),
        ny = Math.ceil(ih / fs);
      const off = document.createElement("canvas");
      off.width = nx;
      off.height = ny;
      const o = off.getContext("2d", { willReadFrequently: true });
      field = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) field.push({ x, y });
      frames = shots.map((shot) => {
        o.clearRect(0, 0, nx, ny);
        o.drawImage(shot, 0, 0, iw / fw, ih / fs);
        const data = o.getImageData(0, 0, nx, ny).data;
        const ink = [],
          covered = new Map();
        for (let y = 0; y < ny; y++)
          for (let x = 0; x < nx; x++) {
            const a = data[(y * nx + x) * 4 + 3] / 255;
            if (a <= 0.25) continue;
            const px = left + x * fw,
              py = top + y * fs;
            // nothing shows at rest; the cat draws in from tail to head over the first 40% of the hold
            const speck =
              Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
            const order = 0.4 * Math.min(0.96, 0.65 * (x / nx) + 0.35 * speck);
            ink.push({
              px,
              py,
              order,
              ch: ramp[Math.max(1, Math.round(a * 9))],
            });
            const cell = Math.floor(py / size) * cols + Math.floor(px / cw);
            covered.set(
              cell,
              Math.min(covered.has(cell) ? covered.get(cell) : 2, order),
            );
          }
        return { ink, covered };
      });
    };
    const draw = (t) => {
      const dt = Math.min(50, last ? t - last : 16);
      last = t;
      if (!shots.every((i) => i.complete && i.width)) return;
      if (el.clientWidth !== w || el.clientHeight !== h) build();
      if (!done) {
        charge = Math.max(0, Math.min(1, charge + (holding ? dt : -dt) / 2300));
        hint.textContent =
          charge > 0 ? Math.round(charge * 100) + "%" : "Click & Hold";
        if (charge === 1) {
          holding = false;
          done = true;
          document.documentElement.style.overflow = "";
          window.scrollTo(0, 0);
          onUnlockRef.current();
        }
      }
      const time = still ? 0 : t / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.textBaseline = "top";
      // holding runs the cat; letting go runs it back to frame 1
      // 23 steps of 100ms: starts on frame 1 and lands on frame 8 at 100%
      const shot =
        frames[
          still
            ? charge === 1
              ? 7
              : 0
            : Math.floor(charge * 23 + 0.001) % frames.length
        ];
      // faint drifting background, brighter near the pointer
      ctx.font = '13px "Geist Mono", monospace';
      for (let i = 0; i < field.length; i++) {
        if (charge > shot.covered.get(i)) continue;
        const c = field[i];
        const px = c.x * cw,
          py = c.y * size;
        const wave =
          Math.sin(c.x * 0.09 + time * 0.5) +
          Math.sin(c.y * 0.13 - time * 0.35) +
          Math.sin((c.x + c.y) * 0.05 + time * 0.25);
        const near = Math.max(0, 1 - Math.hypot(px - mx, py - my) / 140);
        const ch =
          ramp[
            Math.min(
              9,
              Math.floor((Math.max(0, wave / 3 - 0.1) + near * 0.6) * 9),
            )
          ];
        if (ch === " ") continue;
        ctx.fillStyle = "rgba(" + tone() + "," + (0.16 + near * 0.3) + ")";
        ctx.fillText(ch, px, py);
      }
      ctx.font = fs + 'px "Geist Mono", monospace';
      ctx.fillStyle = "rgba(" + tone() + ",0.95)";
      for (const c of shot.ink) {
        if (charge <= c.order) continue;
        const settling = charge - c.order < 0.08 && charge < 1;
        ctx.fillText(
          settling ? ramp[1 + Math.floor(Math.random() * 9)] : c.ch,
          c.px,
          c.py,
        );
        // struck twice on phones so characters this small still read as solid
        if (phone) ctx.fillText(c.ch, c.px + 0.3, c.py);
      }
    };
    const frame = (t) => {
      draw(t);
      raf = requestAnimationFrame(frame);
    };
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const down = (e) => {
      if (!done && e.button === 0) {
        holding = true;
        e.preventDefault();
      }
    };
    const up = () => {
      holding = false;
    };
    const keydown = (e) => {
      if (!done && (e.key === " " || e.key === "Enter")) {
        holding = true;
        e.preventDefault();
      }
    };
    const on = [
      ["pointermove", move],
      ["pointerdown", down],
      ["pointerup", up],
      ["pointercancel", up],
      ["keydown", keydown],
      ["keyup", up],
      ["blur", up],
    ];
    on.forEach(([type, fn]) => window.addEventListener(type, fn));
    // The page stays at the top while locked. The browser can otherwise bring
    // back the old scroll position on refresh, which leaves a gap on unlock.
    window.history.scrollRestoration = "manual";
    const toTop = () => {
      if (!done) window.scrollTo(0, 0);
    };
    window.addEventListener("scroll", toTop);
    toTop();
    document.documentElement.style.overflow = "hidden";
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", toTop);
      on.forEach(([type, fn]) => window.removeEventListener(type, fn));
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div className={unlocked ? "loader unlocked" : "loader"}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <button type="button" ref={hintRef}>
        Click &amp; Hold
      </button>
    </div>
  );
}
