import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { tiles } from "./tiles";
import PivotDemo from "./PivotDemo";
import NfaDemo from "./NfaDemo";
import NextWordDemo from "./NextWordDemo";

const demos = { pivot: PivotDemo, nfa: NfaDemo, gpt: NextWordDemo };

function Recording({ src, poster, label, playing }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    video.muted = true;
    if (playing && !still) video.play().catch(() => {});
    else video.pause();
  }, [playing]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="auto"
      aria-label={label}
    />
  );
}

export default function Grid({ projectsOnly = false, playing = true }) {
  const shown = projectsOnly ? tiles.filter((tile) => tile.project) : tiles;

  return (
    <div
      className={projectsOnly ? "gallery projects only" : "gallery projects"}
    >
      {shown.map((tile) => {
        const Demo = demos[tile.demo];
        // every tile is a link to its own page
        const slug = tile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return (
          <figure
            key={tile.name}
            data-name={tile.name}
            className={tile.project ? "project" : undefined}
          >
            <Link className="frame" to={`/work/${slug}`}>
              {Demo && <Demo />}
              {tile.video && (
                <span className="shaped">
                  <Recording
                    src={tile.video}
                    poster={tile.poster}
                    label={tile.alt}
                    playing={playing}
                  />
                </span>
              )}
              {tile.image && <img src={tile.image} alt={tile.alt} />}
              <figcaption className="card">
                <span>{tile.date}</span>
                <span className={tile.name.length > 16 ? "name long" : "name"}>
                  {tile.name}
                </span>
                <span className="kind">{tile.kind}</span>
              </figcaption>
            </Link>
          </figure>
        );
      })}
    </div>
  );
}
