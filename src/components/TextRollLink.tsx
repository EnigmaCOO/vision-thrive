import React from 'react';

interface TextRollLinkProps {
  href: string;
  children: string;
  className?: string;
  onClick?: () => void;
}

export const TextRollLink: React.FC<TextRollLinkProps> = ({
  href,
  children,
  className = '',
  onClick
}) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`relative inline-block overflow-hidden h-[1.35em] group focus-visible:ring-1 focus-visible:ring-[var(--gold)] focus-visible:outline-none ${className}`}
    >
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span 
        aria-hidden="true" 
        className="absolute inset-0 block text-[var(--gold-deep)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full group-hover:translate-y-0"
      >
        {children}
      </span>
    </a>
  );
};
