import { skills } from "../data";

export default function Marquee() {
  const words = [...new Set(skills.flatMap((g) => g.items))];
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}