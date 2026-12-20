import React from 'react';

/**
 * The Vision Thrive star, on its own, in one colour.
 *
 * The shape comes from /brand/star-mask.png (cut from the gold mark by
 * scripts — alpha only). It is drawn as a CSS mask over `currentColor`, so it
 * is always exactly the colour of the text around it: --ink on a light page,
 * white on a dark page or over the showreel. No second file per theme.
 */
export const StarMark: React.FC<{ className?: string; label?: string }> = ({
  className = '',
  label
}) => (
  <span
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    className={`inline-block bg-current aspect-[402/387] ${className}`}
    style={{
      WebkitMaskImage: 'url(/brand/star-mask.png)',
      maskImage: 'url(/brand/star-mask.png)',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center'
    }}
  />
);
