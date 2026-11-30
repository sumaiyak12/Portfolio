import { Reveal, SceneHead } from "./Reveal";
import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="wrap">
        <SceneHead n="05" title="The Toolkit" sub="What I use to bring ideas to life" />
        <div className="skills__grid">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.1} className="skill-card">
              <h3 className="mono">{g.group}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}