import type { FC } from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: FC<SectionHeadingProps> = ({
  badge,
  title,
  titleHighlight,
  subtitle,
  alignment = 'center',
  className = '',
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

  return (
    <div className={`flex flex-col ${alignClass} mb-12 sm:mb-16 ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border border-[#C9973E]/30 bg-[#2B1A12]/60">
          <span className="w-1.5 h-1.5 bg-[#C9973E] rotate-45 inline-block flex-shrink-0" />
          <span className="text-xs uppercase tracking-[0.2em] text-[#E6C77A] font-medium font-sans">
            {badge}
          </span>
          <span className="w-1.5 h-1.5 bg-[#C9973E] rotate-45 inline-block flex-shrink-0" />
        </div>
      )}

      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-[#F5F0E6] tracking-tight leading-[1.2] max-w-4xl"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {title}
        {titleHighlight && (
          <>
            {' '}
            <em className="gold-text-gradient not-italic">
              {titleHighlight}
            </em>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#F5F0E6]/70 font-sans max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}

      <div className={`mt-5 flex items-center gap-2 ${decorDividerJustify}`}>
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9973E]/60" />
        <div className="w-2 h-2 rotate-45 border border-[#C9973E]" />
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9973E]/60" />
      </div>
    </div>
  );
};
