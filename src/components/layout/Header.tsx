'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────────────────── constants ──────────────────────────── */

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quem é Élcio', href: '#quem-e-elcio' },
  { label: 'História', href: '#historia' },
  { label: 'Causas', href: '#causas' },
  { label: 'Roraima', href: '#roraima' },
  { label: 'Notícias', href: '#noticias' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
] as const;

const WHATSAPP_URL =
  'https://wa.me/5595999999999?text=Olá!%20Vim%20pelo%20site%20do%20Élcio%20Ajuda%20e%20gostaria%20de%20conversar%20com%20a%20equipe.';

/* ──────────────────────────── component ──────────────────────────── */

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* lock body when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      {/* ───── Desktop / fixed header ───── */}
      <header
        id="site-header"
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? 'rgba(10, 22, 40, 0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(18px) saturate(1.6)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(1.6)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.35)' : 'none',
        }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          {/* Logo */}
          <a href="#inicio" className="group flex items-center gap-2" aria-label="Élcio Ajuda — Início">
            <span
              className="text-xl font-extrabold tracking-wide lg:text-2xl"
              style={{ fontFamily: "'Sora', sans-serif", color: '#f0f0f5' }}
            >
              ÉLCIO{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #c9a84c, #d4a017)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                AJUDA
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative px-3 py-2 text-sm font-medium transition-colors duration-200"
                  style={{ color: '#f0f0f5' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#c9a84c')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#f0f0f5')}
                >
                  {label}
                  <span
                    className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full transition-all duration-300 group-hover:w-3/4"
                    style={{ backgroundColor: '#c9a84c' }}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA button (desktop) */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="header-cta-desktop"
            className="hidden lg:inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold tracking-wide transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #c9a84c 0%, #d4a017 100%)',
              color: '#0a1628',
              boxShadow: '0 2px 16px rgba(201,168,76,0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.04)';
              e.currentTarget.style.boxShadow = '0 6px 28px rgba(201,168,76,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 2px 16px rgba(201,168,76,0.3)';
            }}
          >
            {/* WhatsApp mini icon */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Fale com Élcio
          </a>

          {/* Hamburger (mobile) */}
          <button
            id="header-hamburger"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-6 rounded-full"
              style={{ backgroundColor: mobileOpen ? '#c9a84c' : '#f0f0f5' }}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, x: 12 } : { opacity: 1, x: 0 }}
              className="block h-[2px] w-6 rounded-full"
              style={{ backgroundColor: mobileOpen ? '#c9a84c' : '#f0f0f5' }}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-6 rounded-full"
              style={{ backgroundColor: mobileOpen ? '#c9a84c' : '#f0f0f5' }}
            />
          </button>
        </nav>
      </header>

      {/* ───── Fullscreen mobile overlay ───── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-overlay"
            id="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center lg:hidden"
            style={{
              background: 'linear-gradient(180deg, #060d1b 0%, #0a1628 60%, #0f1f3d 100%)',
            }}
          >
            {/* Decorative radial glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 30%, rgba(26,79,212,0.12) 0%, transparent 65%)',
              }}
            />

            <ul className="relative flex flex-col items-center gap-6">
              {NAV_ITEMS.map(({ label, href }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
                >
                  <a
                    href={href}
                    onClick={closeMobile}
                    className="text-2xl font-semibold tracking-wide transition-colors duration-200"
                    style={{ color: '#f0f0f5' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#c9a84c')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#f0f0f5')}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}

              {/* Mobile CTA */}
              <motion.li
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ delay: 0.08 + NAV_ITEMS.length * 0.06, duration: 0.45 }}
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="header-cta-mobile"
                  onClick={closeMobile}
                  className="mt-4 inline-flex items-center gap-2 rounded-full px-8 py-3 text-base font-bold tracking-wide"
                  style={{
                    background: 'linear-gradient(135deg, #c9a84c, #d4a017)',
                    color: '#0a1628',
                    boxShadow: '0 4px 24px rgba(201,168,76,0.35)',
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Fale com Élcio
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
