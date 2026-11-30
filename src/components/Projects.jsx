import { Reveal, SceneHead } from "./Reveal";
import { projects } from "../data";
import { img, thumb } from "../images";

function Shot({ p }) {
  const src = img(p.shot) || (p.live ? thumb(p.live) : null);
  const label = p.live ? p.live.replace(/^https?:\/\//, "").replace(/\/$/, "") : p.title.toLowerCase();
  return (
    <div className="browser">
      <div className="browser__bar">
        <i />
        <i />
        <i />
        <span>{label}</span>
      </div>
      <div className="browser__body">
        <div className="browser__fallback serif">{p.title}</div>
        {src && (
          <img
            src={src}
            alt={`${p.title} screenshot`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work">
      <div className="wrap">
        <SceneHead n="02" title="Now Showing" sub="Featured projects" />
        {projects.map((p, i) => {
          const links = p.links.filter((l) => l.href);
          const Media = p.live ? "a" : "div";
          const mediaProps = p.live ? { href: p.live, target: "_blank", rel: "noreferrer" } : {};
          return (
            <Reveal key={p.id} className={`feature ${i % 2 ? "feature--flip" : ""}`}>
              <Media className="feature__media" {...mediaProps}>
                <Shot p={p} />
              </Media>
              <div className="feature__info">
                <span className="feature__num serif">{p.id}</span>
                <p className="mono">{p.tag}</p>
                <h3 className="serif">{p.title}</h3>
                <p className="desc">{p.desc}</p>
                <ul className="feature__stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {links.length > 0 && (
                  <div className="feature__links">
                    {links.map((l, k) => (
                      <a
                        key={l.label}
                        className={`btn ${k === 0 ? "btn--solid" : ""}`}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}