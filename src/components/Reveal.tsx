import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Quiet structural wrapper — avoids repetitive scroll-triggered fade-up loops
 * across every block so motion stays concentrated on the page's three authored moments.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};
