import React from 'react';
import { motion } from 'framer-motion';

const baseStyles = 'relative inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-softViolet transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary: 'text-offWhite shadow-glow bg-[linear-gradient(135deg,#3A4C8C,#7A5DA9_40%,#E16C38_90%)] hover:shadow-xl',
  secondary: 'border border-softViolet/40 bg-white/70 text-smokeBlack hover:border-softViolet hover:text-softViolet',
  ghost: 'bg-transparent text-smokeBlack hover:text-softViolet'
};

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  ariaLabel,
  className = '',
  onClick
}) {
  const classes = [baseStyles, variants[variant], className].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled || loading}
      aria-label={ariaLabel}
    >
      {loading && (
        <motion.span
          className="mr-2 inline-block h-4 w-4 rounded-full border-2 border-offWhite/60 border-t-offWhite"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 0.8 }}
          role="status"
          aria-live="polite"
        />
      )}
      <span>{children}</span>
    </button>
  );
}
