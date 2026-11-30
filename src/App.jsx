import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LightboxProvider } from "./lightbox";
import Cursor from "./components/Cursor";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Reel from "./components/Reel";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
  }, [done]);

  return (
    <LightboxProvider>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <AnimatePresence>{!done && <Intro onDone={() => setDone(true)} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero ready={done} />
        <Marquee />
        <About />
        <Projects />
        <Gallery />
        <Reel />
        <Skills />
        <Contact />
      </main>
    </LightboxProvider>
  );
}