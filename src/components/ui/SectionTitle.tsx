'use client';

import React from 'react';
import { motion } from 'framer-motion';

/* ──────────────────────────── Types ──────────────────────────── */

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Use `true` when placed on a dark background for light text colours */
  light?: boolean;
}

/* ──────────────────────────── Animations ─────────────────────── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineVariant: any = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 },
  },
};

/* ──────────────────────────── Component ──────────────────────── */

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = 'center',
  className = '',
  light = true,
}: SectionTitleProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  const titleColor = light ? 'text-[#f0f0f5]' : 'text-[#0a1628]';
  const subtitleColor = 'text-[#c9a84c]';
  const descriptionColor = light ? 'text-[#f0f0f5]/70' : 'text-[#0a1628]/70';
  const lineOrigin = align === 'center' ? 'origin-center' : 'origin-left';

  return (
    <motion.div
      className={`flex flex-col gap-4 ${alignClass} ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Subtitle */}
      {subtitle && (
        <motion.span
          variants={fadeUpVariant}
          className={`text-xs font-bold uppercase tracking-[0.25em] ${subtitleColor}`}
        >
          {subtitle}
        </motion.span>
      )}

      {/* Title */}
      <motion.h2
        variants={fadeUpVariant}
        className={`text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl ${titleColor}`}
      >
        {title}
      </motion.h2>

      {/* Decorative gradient line */}
      <motion.div
        variants={lineVariant}
        className={`h-1 w-20 rounded-full ${lineOrigin}`}
        style={{
          background:
            'linear-gradient(90deg, #1a4fd4, #c9a84c)',
        }}
        aria-hidden="true"
      />

      {/* Description */}
      {description && (
        <motion.p
          variants={fadeUpVariant}
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${descriptionColor}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
