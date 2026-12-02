"use client";
import { motion } from "framer-motion";

// Fades content in. `immediate` animates on load (for above-the-fold content);
// otherwise it animates when scrolled into view.
const Reveal = ({ children, delay = 0, className = "", immediate = false }) => {
  const target = { opacity: 1, y: 0 };
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      {...(immediate ? { animate: target } : { whileInView: target, viewport: { once: true, margin: "-60px" } })}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
