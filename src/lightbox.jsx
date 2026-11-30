import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Ctx = createContext({ open: () => {} });
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const open = useCallback((src, caption = "") => setItem({ src, caption }), []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setItem(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setItem(null)}
          >
            <motion.img
              src={item.src}
              alt={item.caption}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
            />
            {item.caption && <p className="mono">{item.caption}</p>}
            <button className="lightbox__x" aria-label="Close" onClick={() => setItem(null)}>
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}