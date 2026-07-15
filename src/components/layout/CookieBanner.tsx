'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────────────────── constants ──────────────────────────── */

const STORAGE_KEY = 'elcio-ajuda-cookie-consent';

interface ConsentState {
  accepted: boolean;
  timestamp: number;
}

/* ──────────────────────────── component ──────────────────────────── */

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);

  /* Check localStorage on mount */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: ConsentState = JSON.parse(stored);
        if (parsed.accepted) return; // already consented
      }
    } catch {
      // ignore parse errors
    }
    // Small delay so it doesn't compete with the preloader
    const timer = setTimeout(() => setVisible(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = useCallback(() => {
    const consent: ConsentState = { accepted: true, timestamp: Date.now() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
      // storage full or blocked
    }
    setVisible(false);
  }, []);

  const handleDismiss = useCallback(() => {
    setVisible(false);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cookie-banner"
          id="cookie-banner"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl p-5 sm:inset-x-auto sm:bottom-6 sm:p-6"
          style={{
            backgroundColor: 'rgba(10, 22, 40, 0.80)',
            backdropFilter: 'blur(20px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
            border: '1px solid rgba(201,168,76,0.12)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.03) inset',
          }}
        >
          {/* ── Close / dismiss ── */}
          <button
            onClick={handleDismiss}
            aria-label="Fechar aviso de cookies"
            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200"
            style={{ color: 'rgba(240,240,245,0.4)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.4)')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* ── Main content ── */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            {/* Cookie icon */}
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: 'rgba(201,168,76,0.1)' }}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" style={{ color: '#c9a84c' }} fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-1 4 4 0 0 1-1-5 4 4 0 0 1-4-4Z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="8" cy="11" r="1" fill="currentColor" />
                <circle cx="12" cy="15" r="1" fill="currentColor" />
                <circle cx="16" cy="12" r="1" fill="currentColor" />
              </svg>
            </div>

            <div className="flex-1">
              <p className="pr-6 text-sm leading-relaxed" style={{ color: 'rgba(240,240,245,0.75)' }}>
                Este site utiliza cookies e tecnologias semelhantes para melhorar sua experiência,
                analisar o tráfego e personalizar conteúdos, conforme a{' '}
                <a
                  href="/privacidade"
                  className="font-medium underline underline-offset-2 transition-colors duration-200"
                  style={{ color: '#c9a84c' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#d4a017')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#c9a84c')}
                >
                  Lei Geral de Proteção de Dados (LGPD)
                </a>
                .
              </p>

              {/* ── Preferences panel ── */}
              <AnimatePresence>
                {prefsOpen && (
                  <motion.div
                    key="prefs-panel"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-3 rounded-xl p-4" style={{ backgroundColor: 'rgba(240,240,245,0.04)' }}>
                      {/* Necessary */}
                      <label className="flex items-center justify-between gap-3">
                        <div>
                          <span className="block text-sm font-medium" style={{ color: '#f0f0f5' }}>
                            Cookies necessários
                          </span>
                          <span className="text-xs" style={{ color: 'rgba(240,240,245,0.45)' }}>
                            Essenciais para o funcionamento do site.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked
                          disabled
                          className="h-4 w-4 rounded accent-[#c9a84c]"
                        />
                      </label>

                      {/* Analytics */}
                      <label className="flex items-center justify-between gap-3 cursor-pointer">
                        <div>
                          <span className="block text-sm font-medium" style={{ color: '#f0f0f5' }}>
                            Cookies analíticos
                          </span>
                          <span className="text-xs" style={{ color: 'rgba(240,240,245,0.45)' }}>
                            Nos ajudam a entender como você navega.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="h-4 w-4 rounded accent-[#c9a84c]"
                        />
                      </label>

                      {/* Marketing */}
                      <label className="flex items-center justify-between gap-3 cursor-pointer">
                        <div>
                          <span className="block text-sm font-medium" style={{ color: '#f0f0f5' }}>
                            Cookies de marketing
                          </span>
                          <span className="text-xs" style={{ color: 'rgba(240,240,245,0.45)' }}>
                            Permitem personalizar anúncios.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          defaultChecked={false}
                          className="h-4 w-4 rounded accent-[#c9a84c]"
                        />
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Action buttons ── */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {/* Accept */}
                <button
                  id="cookie-accept"
                  onClick={handleAccept}
                  className="rounded-full px-6 py-2.5 text-sm font-bold tracking-wide transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #c9a84c, #d4a017)',
                    color: '#0a1628',
                    boxShadow: '0 2px 14px rgba(201,168,76,0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = '0 6px 24px rgba(201,168,76,0.45)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 14px rgba(201,168,76,0.3)';
                  }}
                >
                  Aceitar
                </button>

                {/* Manage preferences */}
                <button
                  id="cookie-manage"
                  onClick={() => setPrefsOpen((prev) => !prev)}
                  className="rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300"
                  style={{
                    border: '1px solid rgba(240,240,245,0.15)',
                    color: 'rgba(240,240,245,0.7)',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)';
                    e.currentTarget.style.color = '#f0f0f5';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(240,240,245,0.15)';
                    e.currentTarget.style.color = 'rgba(240,240,245,0.7)';
                  }}
                >
                  {prefsOpen ? 'Salvar preferências' : 'Gerenciar preferências'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
