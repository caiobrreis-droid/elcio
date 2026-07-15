'use client';

import React from 'react';
import Link from 'next/link';
import { motion, type HTMLMotionProps } from 'framer-motion';

/* ──────────────────────────── Types ──────────────────────────── */

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  href?: string;
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<HTMLMotionProps<'button'>, keyof ButtonBaseProps> & {
    type?: 'button' | 'submit' | 'reset';
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps>;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/* ──────────────────────────── Styles ─────────────────────────── */

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-gradient-to-r from-[#1a4fd4] to-[#2563eb]',
    'text-white',
    'shadow-lg shadow-[#1a4fd4]/25',
    'hover:shadow-xl hover:shadow-[#1a4fd4]/35',
    'border border-white/10',
  ].join(' '),

  secondary: [
    'bg-transparent',
    'text-[#f0f0f5]',
    'border-2 border-[#1a4fd4]',
    'hover:bg-[#1a4fd4]/10',
    'hover:border-[#2563eb]',
  ].join(' '),

  gold: [
    'bg-gradient-to-r from-[#c9a84c] via-[#dbc06e] to-[#c9a84c]',
    'text-[#0a1628]',
    'font-semibold',
    'shadow-lg shadow-[#c9a84c]/25',
    'hover:shadow-xl hover:shadow-[#c9a84c]/40',
    'border border-[#c9a84c]/30',
  ].join(' '),

  ghost: [
    'bg-transparent',
    'text-[#f0f0f5]',
    'hover:bg-white/5',
    'border border-transparent',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5 rounded-lg',
  md: 'px-6 py-3 text-base gap-2 rounded-xl',
  lg: 'px-8 py-4 text-lg gap-2.5 rounded-xl',
};

const disabledStyles =
  'opacity-40 cursor-not-allowed pointer-events-none';

/* ──────────────────────────── Component ──────────────────────── */

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  href,
  children,
  className = '',
  disabled = false,
  ...rest
}: ButtonProps) {
  const combinedClassName = [
    'relative inline-flex items-center justify-center',
    'font-medium tracking-wide transition-colors duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4fd4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1628]',
    'select-none',
    variantStyles[variant],
    sizeStyles[size],
    disabled ? disabledStyles : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { y: 0, scale: 0.98 },
        transition: {
          type: 'spring' as const,
          stiffness: 400,
          damping: 17,
        },
      };

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </>
  );

  /* ── Render as Next.js Link ── */
  if (href && !disabled) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link
          href={href}
          className={combinedClassName}
          {...(rest as Omit<
            React.AnchorHTMLAttributes<HTMLAnchorElement>,
            keyof ButtonBaseProps
          >)}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  /* ── Render as <button> ── */
  const { type = 'button', onClick, ...buttonRest } = rest as ButtonAsButton;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={combinedClassName}
      onClick={onClick}
      {...motionProps}
      {...(buttonRest as HTMLMotionProps<'button'>)}
    >
      {content}
    </motion.button>
  );
}
