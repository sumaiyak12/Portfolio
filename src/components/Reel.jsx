import { Reveal, SceneHead } from "./Reveal";
import { reel, moments } from "../data";
import { img } from "../images";
import { useLightbox } from "../lightbox";

export default function Reel() {
  const { open } = useLightbox();

  return (
    <section id="reel">
      <div className="wrap">
        <SceneHead n="04" title="The Reel" sub="Hackathons, achievements and milestones" />
        <div className="reel">
          {reel.map((r) => {
            const certs = (r.certs || [])
              .map((k) => ({ k, src: img(k), title: moments.find((m) => m.key === k)?.title || k }))
              .filter((c) => c.src);
            return (
              <Reveal key={r.title} delay={0.05} className={`frame ${r.highlight ? "frame--hl" : ""}`}>
                <span className="frame__dot" />
                <span className="mono frame__date">{r.date}</span>
                <h3 className="serif">{r.title}</h3>
                <p className="frame__org">{r.org}</p>
                <p className="frame__text">{r.text}</p>
                {certs.length > 0 && (
                  <div className="frame__certs">
                    {certs.map((c) => (
                      <button key={c.k} onClick={() => open(c.src, c.title)}>
                        {certs.length > 1 ? c.title : "View certificate"}
                      </button>
                    ))}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}