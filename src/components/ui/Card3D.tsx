'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* ──────────────────────────── Types ──────────────────────────── */

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  glare?: boolean;
  maxTilt?: number;
}

/* ──────────────────────────── Component ──────────────────────── */

export default function Card3D({
  children,
  className = '',
  glare = true,
  maxTilt = 8,
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  /* ── Raw motion values ── */
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  /* ── Smoothed with spring ── */
  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  /* ── Transforms ── */
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  /* ── Glare position ── */
  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareOpacity = useMotionValue(0);

  /* ── Dynamic shadow ── */
  const shadowX = useTransform(smoothX, [0, 1], [20, -20]);
  const shadowY = useTransform(smoothY, [0, 1], [20, -20]);

  /* ── Detect mobile & reduced motion ── */
  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    setIsMobile(mobileQuery.matches);
    setPrefersReducedMotion(motionQuery.matches);

    const handleMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const handleMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);

    mobileQuery.addEventListener('change', handleMobileChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      mobileQuery.removeEventListener('change', handleMobileChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const isDisabled = isMobile || prefersReducedMotion;

  /* ── Mouse handlers ── */
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isDisabled || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX.set(x);
      mouseY.set(y);
      glareOpacity.set(0.15);
    },
    [isDisabled, mouseX, mouseY, glareOpacity],
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    glareOpacity.set(0);
  }, [mouseX, mouseY, glareOpacity]);

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden rounded-2xl ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        isDisabled
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              perspective: 1000,
              boxShadow: useTransform(
                [shadowX, shadowY],
                ([sx, sy]) =>
                  `${sx}px ${sy}px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(26, 79, 212, 0.1)`,
              ),
            }
      }
    >
      {/* Card content */}
      {children}

      {/* Glare overlay */}
      {glare && !isDisabled && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.25) 0%, transparent 60%)`,
            ),
            opacity: glareOpacity,
          }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}
