import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const emblemSize = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  }[size];

  const titleSize = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  }[size];

  return (
    <div className={`flex items-center gap-3 shrink-0 ${className}`}>
      {/* House-style Monogram Emblem */}
      <div
        className={`relative ${emblemSize} bg-gradient-to-br from-[#2B1A12] via-[#221813] to-[#17110D] border border-[#C9973E]/80 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:border-[#E6C77A] group-hover:shadow-[0_0_14px_rgba(201,151,62,0.3)] shrink-0`}
      >
        <span
          className="font-serif font-bold text-[#E6C77A] tracking-wider select-none"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          RN
        </span>
        {/* Diamond corner accents */}
        <span className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-[#E6C77A] rotate-45" />
        <span className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-[#E6C77A] rotate-45" />
      </div>

      {/* Brand Typographic Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-widest text-[#F5F0E6] group-hover:text-[#E6C77A] transition-colors ${titleSize}`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          RN DECORS
        </span>
        {showSubtitle && (
          <span className="text-[9px] tracking-[0.22em] text-[#C9973E] uppercase font-sans mt-1">
            Interior & Exterior Wall Panels
          </span>
        )}
      </div>
    </div>
  );
};
