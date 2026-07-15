'use client';

import React from 'react';
import { motion, type Variants } from 'framer-motion';

/* ──────────────────────────── Types ──────────────────────────── */

type RevealVariant = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'fadeIn' | 'scaleIn';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  /** If `true`, animation only plays once (default: true) */
  once?: boolean;
}

/* ──────────────────────────── Variants Map ───────────────────── */

const easeOut = [0.22, 1, 0.36, 1] as const;

const buildVariants = (
  variant: RevealVariant,
  duration: number,
  delay: number,
): Variants => {
  const base: any = {
    transition: { duration, delay, ease: easeOut },
  };

  switch (variant) {
    case 'fadeUp':
      return {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, ...base },
      };
    case 'fadeLeft':
      return {
        hidden: { opacity: 0, x: -40 },
        visible: { opacity: 1, x: 0, ...base },
      };
    case 'fadeRight':
      return {
        hidden: { opacity: 0, x: 40 },
        visible: { opacity: 1, x: 0, ...base },
      };
    case 'fadeIn':
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, ...base },
      };
    case 'scaleIn':
      return {
        hidden: { opacity: 0, scale: 0.85 },
        visible: { opacity: 1, scale: 1, ...base },
      };
  }
};

/* ──────────────────────────── Component ──────────────────────── */

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.6,
  className = '',
  once = true,
}: ScrollRevealProps) {
  const variants = buildVariants(variant, duration, delay);

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}
