import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Intro({ onDone }) {
  const [n, setN] = useState(3);

  useEffect(() => {
    const t = setInterval(() => setN((v) => v - 1), 500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (n <= 0) onDone();
  }, [n, onDone]);

  return (
    <motion.div className="intro" exit={{ opacity: 0, transition: { duration: 0.9 } }}>
      <div className="intro__ring" />
      <div className="intro__cross intro__cross--h" />
      <div className="intro__cross intro__cross--v" />
      <AnimatePresence mode="wait">
        <motion.span
          key={n}
          className="intro__num serif"
          initial={{ opacity: 0, scale: 1.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {n > 0 ? n : ""}
        </motion.span>
      </AnimatePresence>
      <p className="mono intro__label">Roll camera</p>
    </motion.div>
  );
}