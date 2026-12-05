import type { FC } from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
  dark?: boolean;
}

export const SectionHeading: FC<SectionHeadingProps> = ({
  badge,
  title,
  titleHighlight,
  subtitle,
  alignment = 'center',
  className = '',
  dark = false,
}) => {
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[alignment];

  const decorDividerJustify = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  }[alignment];

  const titleColor = dark ? 'text-[#FAF8F5]' : 'text-[#171310]';
  const subtitleColor = dark ? 'text-[#C2B8AC]' : 'text-[#5C4E43]';
  const badgeBg = dark
    ? 'bg-[#30241D]/60 border-[#C49A58]/35'
    : 'bg-[#F4EFE6] border-[#C49A58]/40';

  return (
    <div className={`flex flex-col ${alignClass} mb-12 sm:mb-16 ${className}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3.5 py-1 mb-4 border ${badgeBg} backdrop-blur-xs`}>
          <span className="w-1 h-1 bg-[#C49A58] rotate-45 inline-block shrink-0" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#C49A58] font-semibold font-sans">
            {badge}
          </span>
          <span className="w-1 h-1 bg-[#C49A58] rotate-45 inline-block shrink-0" />
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-normal ${titleColor} tracking-tight leading-[1.18] max-w-4xl`}
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {title}
        {titleHighlight && (
          <>
            {' '}
            <span className="text-shining-gold italic font-normal">
              {titleHighlight}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base ${subtitleColor} font-sans max-w-2xl leading-relaxed`}>
          {subtitle}
        </p>
      )}

      <div className={`mt-5 flex items-center gap-2.5 ${decorDividerJustify}`}>
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C49A58]/60" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#C49A58] bg-[#C49A58]/20" />
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C49A58]/60" />
      </div>
    </div>
  );
};
