import React from 'react';
import { Link } from 'react-router-dom';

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
  const classes = `relative inline-block overflow-hidden h-[1.35em] group focus-visible:ring-1 focus-visible:ring-[var(--gold)] focus-visible:outline-none ${className}`;

  // An in-app route navigates through the router; anything else (an anchor,
  // an external URL) stays a plain anchor.
  const isRoute = href.startsWith('/') && !href.startsWith('//');

  const inner = (
    <>
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span 
        aria-hidden="true" 
        className="absolute inset-0 block text-[var(--gold-deep)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full group-hover:translate-y-0"
      >
        {children}
      </span>
    </>
  );

  if (isRoute) {
    return (
      <Link to={href} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={href} onClick={onClick} className={classes}>
      {inner}
    </a>
  );
};
