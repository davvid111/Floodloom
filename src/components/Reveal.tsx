import React from 'react';
import { motion } from 'framer-motion';

// Single locked architectural easing curve across the entire site (DESIGN_SYSTEM.md Section 5)
export const ARCHITECTURAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02, margin: '40px 0px 0px 0px' }}
      transition={{ duration: 0.6, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SectionEyebrowProps {
  text: string;
  dark?: boolean;
}

export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({ text, dark = false }) => {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span
        className={`h-[1px] w-8 shrink-0 ${
          dark ? 'bg-paper/35' : 'bg-navy/30'
        }`}
      />
      <span
        className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
          dark ? 'text-paper/75' : 'text-slateMuted'
        }`}
      >
        {text}
      </span>
    </div>
  );
};
