import { Navigate, useOutletContext, useParams } from "react-router-dom";
import { Recording } from "./Grid";
import { tiles, toSlug } from "./tiles";
import { media } from "./media";
import { FaGithub } from "react-icons/fa";
import PivotDemo from "./PivotDemo";
import NfaDemo from "./NfaDemo";
import NextWordDemo from "./NextWordDemo";

const demos = { pivot: PivotDemo, nfa: NfaDemo, gpt: NextWordDemo };

export default function Work() {
  const { slug } = useParams();
  const { unlocked } = useOutletContext();
  const tile = tiles.find((item) => toSlug(item.name) === slug);

  if (!tile) return <Navigate to="/" replace />;

  const Demo = demos[tile.demo];
  const shots = media[slug] || [];

  return (
    <article
      className={tile.kind === "photos" ? "work" : "work is-project"}
      key={slug}
    >
      <div
        className={tile.name.length > 24 ? "work-top long" : "work-top"}
        aria-hidden="true"
      >
        {tile.name}
      </div>
      <div className="work-text">
        <h1>{tile.name}</h1>
        <p className="work-date">{tile.date}</p>
        {/* photo sets are just a name and a date */}
        {tile.kind !== "photos" && (
          <>
            <hr />
            <p>
              {tile.description ||
                `A short description of ${tile.name} will go here.`}
            </p>
            {tile.tech && (
              <>
                <hr />
                <ul className="work-tech" aria-label="Tech stack">
                  {tile.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {tile.github && (
              <>
                <hr />
                <a
                  className="work-github"
                  href={tile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tile.name} on GitHub`}
                >
                  <FaGithub aria-hidden="true" />
                </a>
              </>
            )}
          </>
        )}
      </div>
      <div className="work-media">
        {Demo && <Demo />}
        {tile.video && (
          <Recording
            src={tile.video}
            poster={tile.poster}
            label={tile.alt}
            playing={unlocked}
          />
        )}
        {/* no stills for this one yet: show what its tile shows */}
        {!Demo && !shots.length && <img src={tile.image} alt={tile.alt} />}
        {shots.map((shot, i) => (
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            loading={i < 2 ? "eager" : "lazy"}
            className={shot.phone ? "phone" : undefined}
            style={{ "--ratio": shot.ratio }}
          />
        ))}
      </div>
    </article>
  );
}
