import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  inverted = false,
}) => {
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  }[size];

  const titleSize = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  }[size];

  const taglineSize = {
    sm: 'text-[6px] sm:text-[7px]',
    md: 'text-[7px] sm:text-[8px]',
    lg: 'text-[8px] sm:text-[9px]',
  }[size];

  const textColor = inverted ? 'text-[#FAF8F5]' : 'text-[#171310]';
  const tagColor = inverted ? 'text-[#C49A58]' : 'text-[#7A6E63]';

  return (
    <div className={`flex items-center gap-3 shrink-0 select-none ${className}`}>
      {/* ── Gold Architectural House Symbol ── */}
      <div className={`relative ${iconDimensions} shrink-0 flex items-center justify-center`}>
        <svg
          className="w-full h-full text-[#C49A58]"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Architectural Triangular Roof & Overhang */}
          <path
            d="M18 3L2 15H6.5V32H29.5V15H34L18 3Z"
            stroke="#C49A58"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Central Architectural Portal / Column */}
          <path
            d="M14 32V19.5H22V32"
            stroke="#C49A58"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle Geometric Apex Accent */}
          <path
            d="M18 8.5V13"
            stroke="#C49A58"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Horizontal Transom Bar */}
          <line
            x1="14"
            y1="23.5"
            x2="22"
            y2="23.5"
            stroke="#C49A58"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* ── Wordmark & Tagline ── */}
      <div className="flex flex-col justify-center leading-tight">
        <span
          className={`font-serif font-black tracking-[0.16em] sm:tracking-[0.18em] transition-colors ${textColor} ${titleSize}`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          RN DECORS
        </span>
        {showSubtitle && (
          <span
            className={`font-sans font-semibold tracking-[0.24em] uppercase transition-colors mt-0.5 ${tagColor} ${taglineSize}`}
          >
            DESIGN YOUR DREAM INTO REALITY
          </span>
        )}
      </div>
    </div>
  );
};
