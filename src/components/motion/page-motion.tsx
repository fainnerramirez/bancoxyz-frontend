import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageMotionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function PageMotion({ children, delay = 0, className }: PageMotionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: '100%', flex: '1 1 50%', minWidth: 0 }}
    >
      {children}
    </motion.div>
  );
}

export function MotionCard({ children, delay = 0, className }: PageMotionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: '100%', flex: '1 1 50%', minWidth: 0 }}
    >
      {children}
    </motion.div>
  );
}
