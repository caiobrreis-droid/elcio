'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────────────────── types ──────────────────────────── */

interface PreloaderProps {
  onComplete?: () => void;
}

/* ──────────────────────────── particles ──────────────────────────── */

const PARTICLES = Array.from({ length: 7 }, (_, i) => ({
  id: i,
  size: 3 + Math.random() * 5,
  x: 10 + Math.random() * 80,       // % from left
  y: 15 + Math.random() * 70,       // % from top
  duration: 3 + Math.random() * 4,  // float cycle in seconds
  delay: Math.random() * 2,
  color: i % 2 === 0 ? '#1a4fd4' : '#c9a84c',
}));

/* ──────────────────────────── component ──────────────────────────── */

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  /* Simulate loading progress 0 → 100 */
  useEffect(() => {
    const totalDuration = 2400; // ms
    const interval = 30;
    const steps = totalDuration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      // ease-out curve for more natural feel
      const t = step / steps;
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.min(Math.round(eased * 100), 100));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  /* Trigger exit after progress completes */
  useEffect(() => {
    if (progress >= 100) {
      const exitTimer = setTimeout(() => setShow(false), 350);
      return () => clearTimeout(exitTimer);
    }
  }, [progress]);

  const handleExitComplete = useCallback(() => {
    onComplete?.();
  }, [onComplete]);

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {show && (
        <motion.div
          key="preloader"
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{ backgroundColor: '#060d1b' }}
        >
          {/* ── Floating particles ── */}
          {PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.x}%`,
                top: `${p.y}%`,
                backgroundColor: p.color,
                opacity: 0.4,
                filter: `blur(${p.size > 5 ? 1 : 0}px)`,
              }}
              animate={{
                y: [-15, 15, -15],
                x: [-8, 8, -8],
                opacity: [0.25, 0.6, 0.25],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* ── Radial glow behind EA ── */}
          <div
            className="pointer-events-none absolute"
            style={{
              width: 320,
              height: 320,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(26,79,212,0.12) 0%, rgba(201,168,76,0.06) 40%, transparent 70%)',
              animation: 'preloaderGlow 2.8s ease-in-out infinite alternate',
            }}
          />

          {/* ── EA text ── */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative text-8xl font-black tracking-[0.15em] sm:text-9xl"
            style={{
              fontFamily: "'Sora', sans-serif",
              background: 'linear-gradient(135deg, #1a4fd4 0%, #6b8dd6 35%, #c9a84c 65%, #d4a017 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 40px rgba(26,79,212,0.3)) drop-shadow(0 0 60px rgba(201,168,76,0.15))',
            }}
          >
            EA
          </motion.h1>

          {/* ── Tagline ── */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 text-sm font-medium tracking-[0.25em] uppercase sm:text-base"
            style={{ color: 'rgba(240,240,245,0.45)' }}
          >
            Construindo caminhos para Roraima
          </motion.p>

          {/* ── Progress bar ── */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 200 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-10 overflow-hidden rounded-full"
            style={{
              height: 3,
              backgroundColor: 'rgba(240,240,245,0.08)',
              maxWidth: 200,
              width: '100%',
            }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #1a4fd4, #c9a84c)',
                transition: 'width 0.15s ease-out',
                boxShadow: '0 0 12px rgba(201,168,76,0.4)',
              }}
            />
          </motion.div>

          {/* ── Percentage ── */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="mt-3 text-xs font-mono tracking-widest"
            style={{ color: 'rgba(240,240,245,0.3)' }}
          >
            {progress}%
          </motion.span>

          {/* ── Keyframes ── */}
          <style>{`
            @keyframes preloaderGlow {
              0% { transform: scale(1); opacity: 0.7; }
              100% { transform: scale(1.15); opacity: 1; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
