'use client';

import { useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'md' | 'lg' | 'fullscreen';
  title?: string;
}

export default function Modal({
  isOpen,
  onClose,
  children,
  size = 'lg',
  title,
}: ModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleEsc = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleEsc]);

  const sizeClasses = {
    md: 'max-w-lg',
    lg: 'max-w-4xl',
    fullscreen: 'max-w-full w-full h-full',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Content */}
          <motion.div
            ref={contentRef}
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Modal'}
            className={`relative z-10 w-full ${sizeClasses[size]} ${
              size === 'fullscreen' ? 'rounded-none' : 'rounded-2xl'
            } overflow-hidden`}
            style={{
              background: 'linear-gradient(180deg, #0a1628 0%, #060d1b 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 25px 80px rgba(0,0,0,0.5)',
            }}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:bg-white/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {title && (
              <div className="border-b border-white/10 px-8 py-5">
                <h3 className="text-xl font-bold text-[#f0f0f5]" style={{ fontFamily: "'Sora', sans-serif" }}>
                  {title}
                </h3>
              </div>
            )}

            <div className={`${size === 'fullscreen' ? 'h-full' : 'max-h-[80vh]'} overflow-y-auto p-8`}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
