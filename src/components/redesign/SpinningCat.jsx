import { useEffect, useRef } from "react";
import lastFrame from "../../assets/redesign/cat/8.png";

const ramp = " .:-=+*#%@";

// A small ASCII cat at the foot of every page. Drag sideways to turn it.
export default function SpinningCat() {
  const ref = useRef(null);

  useEffect(() => {
    const mini = ref.current;
    const image = new Image();
    image.src = lastFrame;
    let live = true;

    const drawMini = () => {
      const src = image;
      // trim the empty margin around this frame
      const full = document.createElement("canvas");
      full.width = src.width;
      full.height = src.height;
      const f = full.getContext("2d", { willReadFrequently: true });
      f.drawImage(src, 0, 0);
      const d = f.getImageData(0, 0, src.width, src.height).data;
      let x0 = src.width,
        y0 = src.height,
        x1 = 0,
        y1 = 0;
      for (let y = 0; y < src.height; y++)
        for (let x = 0; x < src.width; x++) {
          if (d[(y * src.width + x) * 4 + 3] > 64) {
            x0 = Math.min(x0, x);
            x1 = Math.max(x1, x);
            y0 = Math.min(y0, y);
            y1 = Math.max(y1, y);
          }
        }
      const bw = x1 - x0 + 1,
        bh = y1 - y0 + 1;
      const mh = 80;
      const mw = Math.round((mh * bw) / bh);
      const cellW = 1.8,
        cellH = 3,
        nx = Math.ceil(mw / cellW),
        ny = Math.ceil(mh / cellH);
      const off = document.createElement("canvas");
      off.width = nx;
      off.height = ny;
      const o = off.getContext("2d", { willReadFrequently: true });
      o.drawImage(src, x0, y0, bw, bh, 0, 0, mw / cellW, mh / cellH);
      const a = o.getImageData(0, 0, nx, ny).data;
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      mini.width = mw * dpr;
      mini.height = mh * dpr;
      mini.style.width = mw + "px";
      mini.style.height = mh + "px";
      // inflate the drawing: each character gets a depth from how far it sits inside the outline
      const ink = (x, y) =>
        x >= 0 &&
        y >= 0 &&
        x < nx &&
        y < ny &&
        a[(y * nx + x) * 4 + 3] / 255 > 0.25;
      const dist = new Float32Array(nx * ny).map((_, i) =>
        ink(i % nx, Math.floor(i / nx)) ? 1e3 : 0,
      );
      const diag = Math.hypot(cellW, cellH);
      const relax = (x, y, dx, dy, cost) => {
        const near =
          x + dx >= 0 && y + dy >= 0 && x + dx < nx && y + dy < ny
            ? dist[(y + dy) * nx + x + dx]
            : 0;
        if (near + cost < dist[y * nx + x]) dist[y * nx + x] = near + cost;
      };
      for (let y = 0; y < ny; y++)
        for (let x = 0; x < nx; x++) {
          relax(x, y, -1, 0, cellW);
          relax(x, y, 0, -1, cellH);
          relax(x, y, -1, -1, diag);
          relax(x, y, 1, -1, diag);
        }
      for (let y = ny - 1; y >= 0; y--)
        for (let x = nx - 1; x >= 0; x--) {
          relax(x, y, 1, 0, cellW);
          relax(x, y, 0, 1, cellH);
          relax(x, y, 1, 1, diag);
          relax(x, y, -1, 1, diag);
        }
      const glyphs = [];
      for (let y = 0; y < ny; y++)
        for (let x = 0; x < nx; x++) {
          if (!ink(x, y)) continue;
          const v = a[(y * nx + x) * 4 + 3] / 255;
          glyphs.push({
            x: x * cellW + cellW / 2 - mw / 2,
            y: y * cellH,
            z: Math.min(18, 4.5 * Math.sqrt(dist[y * nx + x])),
            ch: ramp[Math.max(1, Math.round(v * 9))],
          });
        }
      const m = mini.getContext("2d");
      // each letter is drawn once, then stamped, so that turning stays cheap
      const boxW = cellH * 1.4,
        boxH = cellH * 1.4;
      // one set of letters per theme, made the first time it is needed
      const sets = {};
      const lettersIn = (tone) => {
        if (sets[tone]) return sets[tone];
        const sprites = (sets[tone] = {});
        for (const ch of ramp.slice(1)) {
          const sprite = document.createElement("canvas");
          sprite.width = Math.ceil(boxW * dpr * 2);
          sprite.height = Math.ceil(boxH * dpr * 2);
          const g = sprite.getContext("2d");
          g.scale(dpr * 2, dpr * 2);
          g.font = cellH + 'px "Geist Mono", monospace';
          g.textBaseline = "top";
          g.textAlign = "center";
          g.fillStyle = tone;
          // struck twice so glyphs this small still read as solid
          g.fillText(ch, boxW / 2, 0);
          g.fillText(ch, boxW / 2 + 0.3, 0);
          sprites[ch] = sprite;
        }
        return sprites;
      };
      spin = () => {
        const sprites = lettersIn(
          document.documentElement.dataset.theme === "dark"
            ? "#f2f2f2"
            : "#000000",
        );
        const c = Math.cos(angle),
          sn = Math.sin(angle);
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.clearRect(0, 0, mini.width, mini.height);
        // letters turn with the cat (mirrored from behind), never thinner than a sliver
        const face = (c < 0 ? -1 : 1) * Math.max(0.35, Math.abs(c));
        // the slices between the two faces fade in as it turns, so the body fills without a jump
        const fill = Math.min(1, Math.max(0, (Math.abs(sn) - 0.2) / 0.7));
        const inner = fill * fill * (3 - 2 * fill);
        for (const side of [-1, -0.66, -0.33, 0, 0.33, 0.66, 1]) {
          const weight = Math.abs(side) === 1 ? 1 : inner;
          if (weight < 0.02) continue;
          const tone =
            document.documentElement.dataset.theme === "dark"
              ? "242,242,242"
              : "0,0,0";
          // the nearer side is brighter, changing smoothly as it comes round
          m.globalAlpha = weight * (0.65 + 0.35 * side * c);
          for (const g of glyphs) {
            m.setTransform(
              dpr * face,
              0,
              0,
              dpr,
              dpr * (mw / 2 + g.x * c + side * g.z * sn),
              dpr * g.y,
            );
            m.drawImage(sprites[g.ch], -boxW / 2, 0, boxW, boxH);
          }
        }
      };
      spin();
    };
    // drag sideways to turn the cat: one full width is one full turn
    let angle = 0,
      spin = () => {},
      grab = null,
      queued = 0;
    const turn = (to) => {
      angle = to % (Math.PI * 2);
      if (!queued)
        queued = requestAnimationFrame(() => {
          queued = 0;
          spin();
        });
    };
    const grabCat = (e) => {
      grab = { x: e.clientX, angle };
      mini.setPointerCapture(e.pointerId);
      mini.style.cursor = "grabbing";
      e.preventDefault();
    };
    const dragCat = (e) => {
      if (grab)
        turn(
          grab.angle +
            ((e.clientX - grab.x) / mini.getBoundingClientRect().width) *
              Math.PI *
              2,
        );
    };
    const dropCat = () => {
      grab = null;
      mini.style.cursor = "grab";
    };
    // turns slowly by itself, left to right: one full turn in 16 seconds
    const still3d = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let last = 0,
      loop = 0,
      onScreen = true;
    const watch = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    watch.observe(mini);
    const autoTurn = (t) => {
      loop = requestAnimationFrame(autoTurn);
      const dt = t - last;
      if (dt < 32) return; // about 30 frames a second is plenty
      last = t;
      if (grab || !onScreen || mini.closest(".locked")) return;
      angle =
        (angle + (Math.PI * 2 * Math.min(dt, 64)) / 16000) % (Math.PI * 2);
      spin();
    };
    if (!still3d) loop = requestAnimationFrame(autoTurn);
    const keyCat = (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        turn(angle + ((e.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 12);
      }
    };
    const on = [
      ["pointerdown", grabCat],
      ["pointermove", dragCat],
      ["pointerup", dropCat],
      ["pointercancel", dropCat],
      ["keydown", keyCat],
    ];
    on.forEach(([type, fn]) => mini.addEventListener(type, fn));
    // redraw when the theme changes
    const theme = new MutationObserver(() => {
      if (image.complete) drawMini();
    });
    theme.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    Promise.all([image.decode(), document.fonts.load('3px "Geist Mono"')])
      .then(() => {
        if (live) drawMini();
      })
      .catch(() => {});
    return () => {
      live = false;
      cancelAnimationFrame(queued);
      cancelAnimationFrame(loop);
      watch.disconnect();
      theme.disconnect();
      on.forEach(([type, fn]) => mini.removeEventListener(type, fn));
    };
  }, []);

  return (
    <div className="email shown">
      <canvas
        ref={ref}
        tabIndex={0}
        role="img"
        aria-label="ASCII cat. Drag or use the arrow keys to turn it around."
        style={{ cursor: "grab", touchAction: "pan-y" }}
      />
    </div>
  );
}
