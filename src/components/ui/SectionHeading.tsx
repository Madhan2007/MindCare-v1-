import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) => {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = light ? 'text-[#FFFFFF]' : 'text-[#1E352B]';
  const eyebrowColor = light ? 'text-[#D8E5D9]/90' : 'text-[#1F4336]';
  const subtitleColor = light ? 'text-[#EEF3EE]/85' : 'text-[#3A5247]';

  return (
    <div className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && (
        <p className={`text-xs font-semibold tracking-[0.14em] uppercase mb-3 ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif font-normal text-[clamp(1.875rem,3vw,2.55rem)] leading-[1.14] tracking-[-0.01em] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-[1.0625rem] leading-[1.65] ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
