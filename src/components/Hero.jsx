import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import profile from "../assets/profile.png";
import { person } from "../data";

const ease = [0.22, 1, 0.36, 1];
const roles = ["Full-Stack Developer", "AI Builder", "Hackathon Finalist", "Mehndi Artist"];

function Ticker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="ticker">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{ display: "inline-block" }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const line = (word, delay) => (
  <span className="hero__mask">
    <motion.span
      className="hero__word serif"
      initial={{ y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.2, ease, delay }}
    >
      {word}
    </motion.span>
  </span>
);

export default function Hero({ ready }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);
  const opacity = useTransform(scrollY, [0, 650], [1, 0.25]);

  const fade = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section id="top" className="hero">
      <div className="hero__spot" />

      <motion.div className="hero__parallax" style={{ y, opacity }}>
        <motion.div
          className="hero__photo"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.1 }}
          transition={{ duration: 2, ease }}
        >
          <img src={profile} alt="Sumaiya Khan" />
        </motion.div>
      </motion.div>

      <div className="wrap hero__inner">
        <div className="hero__text">
          <motion.p className="mono" {...fade(0.3)}>
            A Sumaiya Khan production
          </motion.p>

          <h1>
            {ready && line(person.first, 0.4)}
            {ready && line(person.last, 0.55)}
          </h1>

          <motion.p className="hero__tag serif" {...fade(1.1)}>
            “{person.tagline}”
          </motion.p>

          <motion.p className="hero__role" {...fade(1.3)}>
            <span className="mono">Now playing</span> <Ticker />
          </motion.p>

          <motion.div className="hero__cta" {...fade(1.5)}>
            <a href="#work" className="btn btn--solid">
              Watch my work
            </a>
            <a href="#contact" className="btn">
              Get in touch
            </a>
          </motion.div>

          <motion.p className="mono hero__credits" {...fade(1.7)}>
            {person.year} · {person.college}
          </motion.p>
        </div>
      </div>

      <div className="hero__scroll mono">Scroll</div>
    </section>
  );
}