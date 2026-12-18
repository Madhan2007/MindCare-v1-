import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#1F4336] text-[#FFFFFF] hover:bg-[#19352B] border border-transparent shadow-xs',
  secondary:
    'bg-[#D8E5D9] text-[#1E352B] hover:bg-[#C6D8C8] border border-[#B8CCB9]',
  outline:
    'bg-[#EEF3EE]/60 text-[#1E352B] hover:bg-[#D8E5D9]/70 border border-[#1E352B]/25',
  ghost:
    'bg-transparent text-[#1E352B] hover:bg-[#D8E5D9]/60 border border-transparent',
  danger:
    'bg-[#FFFFFF] text-[#8B2E2E] hover:bg-[#FDF2F2] border border-[#8B2E2E]/30',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-[15px]',
  lg: 'min-h-[48px] px-7 py-3 text-[15px] sm:text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-sans font-semibold tracking-normal leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
