import { Reveal, SceneHead } from "./Reveal";
import { person } from "../data";

export default function Contact() {
  const hasEmail = person.email && !person.email.startsWith("YOUR_");
  return (
    <section id="contact">
      <div className="wrap contact">
        <SceneHead n="06" title="Final Scene" />
        <Reveal>
          <p className="contact__big serif">
            Let’s build something <em>worth watching.</em>
          </p>
        </Reveal>
        <Reveal delay={0.15} className="contact__row">
          {hasEmail && (
            <a className="btn btn--solid" href={`mailto:${person.email}`}>
              {person.email}
            </a>
          )}
          <a className="btn" href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a className="btn" href={person.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          {person.instagram && (
            <a className="btn" href={person.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          )}
          {person.resume && (
            <a className="btn" href={person.resume} download>
              Resume ↓
            </a>
          )}
        </Reveal>

        <footer className="credits">
          <p className="mono">Written, designed and directed by</p>
          <p className="serif credits__name">{person.name}</p>
          <p className="mono">© {new Date().getFullYear()} · The End</p>
        </footer>
      </div>
    </section>
  );
}