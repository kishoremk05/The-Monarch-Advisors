import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type DriftRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function DriftReveal({ children, className, delay = 0 }: DriftRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      {...(className ? { className } : {})}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.18 }}
      {...(reduceMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
    >
      {children}
    </motion.div>
  );
}
