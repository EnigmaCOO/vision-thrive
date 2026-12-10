import React from 'react';
import { SRCSET } from '../assets';

/**
 * An <img> that carries a srcset when one exists for that source.
 *
 * Phase C of docs/landing-redesign-plan.md. Call sites keep passing the same
 * ASSETS path they always did; if that path has responsive variants, the
 * browser gets the choice. Anything without variants renders as a plain
 * <img>, so this is safe to use everywhere.
 */
export const Photo: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & { src: string; sizes?: string }
> = ({ src, sizes = '100vw', alt = '', ...rest }) => (
  <img
    src={src}
    srcSet={SRCSET[src]}
    sizes={SRCSET[src] ? sizes : undefined}
    alt={alt}
    {...rest}
  />
);
