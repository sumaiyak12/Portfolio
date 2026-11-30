import profile from "../assets/profile.png";
import { Reveal, SceneHead } from "./Reveal";
import { person, stats, behindTheScenes } from "../data";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SceneHead n="01" title="The Story" sub="Who is behind the camera" />

        <div className="about2">
          <Reveal className="about2__portrait">
            <img src={profile} alt="Sumaiya Khan" loading="lazy" />
            <span className="mono">Sumaiya Khan · SRMCEM</span>
          </Reveal>

          <div className="about2__right">
            <Reveal className="about__bio">
              {person.bio.map((p, i) => (
                <p key={i} className={i === 0 ? "about__lead serif" : ""}>
                  {p}
                </p>
              ))}
            </Reveal>

            <div className="about2__stats">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.12} className="stat">
                  <strong className="serif">{s.value}</strong>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="bts">
          <Reveal>
            <p className="mono bts__title">Behind the scenes</p>
          </Reveal>
          <div className="bts__grid">
            {behindTheScenes.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.12} className="bts__card">
                <h3 className="serif">{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}