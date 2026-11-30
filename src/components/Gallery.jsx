import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Reveal, SceneHead } from "./Reveal";
import { moments } from "../data";
import { img, imgsWithPrefix } from "../images";
import { useLightbox } from "../lightbox";

export default function Gallery() {
  const { open } = useLightbox();
  const [tab, setTab] = useState("All");

  const items = useMemo(() => {
    const base = moments.map((m) => ({ ...m, src: img(m.key) }));
    const art = imgsWithPrefix("mehndi").map((m, i) => ({
      key: m.name,
      title: `Mehndi design ${i + 1}`,
      caption: "Mehndi art",
      cat: "Mehndi",
      src: m.src,
    }));
    // In production, tiles without a picture are hidden. In dev they show an "add photo" hint.
    return [...base, ...art].filter((m) => m.src || import.meta.env.DEV);
  }, []);

  if (!items.length) return null;

  const cats = ["Wins", "Certificates", "Mehndi"].filter((c) => items.some((i) => i.cat === c));
  const tabs = ["All", ...cats];
  const shown = tab === "All" ? items : items.filter((i) => i.cat === tab);

  return (
    <section id="moments" className="alt">
      <div className="wrap">
        <SceneHead n="03" title="Moments" sub="Trophies, certificates and the art I make" />

        <Reveal>
          <div className="tabs">
            {tabs.map((t) => (
              <button key={t} className={`tab ${t === tab ? "tab--on" : ""}`} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          key={tab}
          className="masonry"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {shown.map((m) =>
            m.src ? (
              <figure key={m.key} className="tile" onClick={() => open(m.src, m.title)}>
                <img src={m.src} alt={m.title} loading="lazy" />
                <figcaption>
                  <strong>{m.title}</strong>
                  <span>{m.caption}</span>
                </figcaption>
              </figure>
            ) : (
              <div key={m.key} className="tile tile--empty">
                Add <code>src/assets/images/moments/{m.key}.jpg</code>
              </div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}