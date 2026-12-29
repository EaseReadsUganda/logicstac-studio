import React from 'react';

interface MarkProps {
  className?: string;
}

/**
 * Architectural geometric "L" emblem for Logicstac Studio, preserving the
 * stepped block-pillar aesthetic of the editorial design system.
 */
export const LogicstacMark: React.FC<MarkProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    {/* Left stepped architectural accent pillar */}
    <rect x="8" y="20" width="9" height="40" />
    {/* Primary geometric "L" monolith with rounded outer top-left corner */}
    <path d="M23 12C23 7.58 26.58 4 31 4H35V46C35 47.66 36.34 49 38 49H56V60H23V12Z" />
  </svg>
);

export type ClientBrandKey = 'kestrel' | 'northway' | 'clearpath' | 'ledgerly';

export const ClientLogo: React.FC<{ brandKey: ClientBrandKey; className?: string }> = ({
  brandKey,
  className = '',
}) => {
  switch (brandKey) {
    case 'kestrel':
      return (
        <span
          className={`inline-flex items-center gap-2 font-display font-bold tracking-[-0.03em] text-[17px] text-current ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
            <path d="M3 19L10.5 5H15L9.5 14.8L14.5 19H3ZM15.8 19L11.8 14.5L16.8 5H21L15.8 19Z" />
          </svg>
          <span>Kestrel</span>
        </span>
      );
    case 'northway':
      return (
        <span
          className={`inline-flex items-center gap-2 font-display font-bold tracking-[-0.02em] text-[17px] text-current ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
            <path d="M12 2L21 20H16.2L12 11.4L7.8 20H3L12 2Z" />
          </svg>
          <span>northway</span>
        </span>
      );
    case 'clearpath':
      return (
        <span
          className={`inline-flex items-center gap-2 font-display font-semibold tracking-[-0.025em] text-[17px] text-current ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current shrink-0" strokeWidth="2.4" aria-hidden="true">
            <rect x="3.5" y="3.5" width="17" height="17" rx="8.5" />
            <path d="M9 12H15M12 9V15" />
          </svg>
          <span>Clearpath</span>
        </span>
      );
    case 'ledgerly':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-display font-bold tracking-[-0.03em] text-[17px] text-current ${className}`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
            <rect x="4" y="4" width="4.5" height="16" />
            <rect x="10.5" y="10" width="4.5" height="10" />
            <rect x="17" y="15.5" width="3.5" height="4.5" />
          </svg>
          <span>Ledgerly</span>
        </span>
      );
  }
};
