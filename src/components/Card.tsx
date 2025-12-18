import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function Card({ children, className = '', hover = true, gradient = false }: CardProps) {
  const hoverEffect = hover ? 'hover:scale-105 hover:shadow-2xl' : '';
  const gradientBorder = gradient ? 'border-transparent bg-gradient-to-br from-[var(--ocean-blue)] via-[var(--seafoam)] to-[var(--sand-golden)] p-[2px]' : 'border-[var(--border)] dark:border-gray-700';

  return (
    <div className={`${gradientBorder} rounded-2xl transition-all duration-300 ${className}`}>
      <div className={`bg-white dark:bg-gray-800 rounded-2xl p-6 h-full backdrop-blur-sm shadow-lg ${hoverEffect}`}>
        {children}
      </div>
    </div>
  );
}
