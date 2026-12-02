"use client";
import { motion } from "framer-motion";

// Section rule that draws in from the left when it scrolls into view,
// like a line being laid down on a printed page.
const RuleLine = () => (
  <motion.div
    aria-hidden="true"
    className="h-px origin-left bg-ink"
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
  />
);

export default RuleLine;
