"use client";
import { MotionConfig } from "framer-motion";

// Honour the visitor's "reduce motion" system setting for every animation on the site.
const MotionProvider = ({ children }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

export default MotionProvider;
