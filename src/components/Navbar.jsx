import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { person } from "../data";

const links = [
  ["about", "About"],
  ["work", "Work"],
  ["moments", "Moments"],
  ["reel", "Reel"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`nav ${solid ? "nav--solid" : ""}`}>
        <a href="#top" className="nav__logo serif">
          {person.first[0]}
          {person.last[0]}
        </a>
        <nav className="nav__links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <button className="nav__burger" onClick={() => setOpen(true)}>
          Menu
        </button>
        <motion.div className="nav__progress" style={{ scaleX: scrollYProgress }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="nav__burger menu__x" onClick={() => setOpen(false)}>
              Close
            </button>
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}