import React from 'react';
import {
  Box,
  Building2,
  Clapperboard,
  Code2,
  Megaphone,
  PenTool,
  Printer,
  ShoppingBag,
  Trophy,
  Truck,
  type LucideIcon
} from 'lucide-react';
import type { Media, ServiceIcon as IconKey } from '../data/servicePages';
import { Photo } from './Photo';
import { StarMark } from './StarMark';

const ICONS: Record<IconKey, LucideIcon> = {
  megaphone: Megaphone,
  code: Code2,
  bag: ShoppingBag,
  pen: PenTool,
  clapper: Clapperboard,
  printer: Printer,
  trophy: Trophy,
  building: Building2,
  cube: Box,
  truck: Truck
};

export const ServiceIcon: React.FC<{ icon: IconKey; className?: string }> = ({ icon, className }) => {
  const Icon = ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
};

/**
 * A rounded media panel. Images and videos fill it; screenshots sit
 * contained on a quiet panel; an empty slot renders a deliberate branded
 * panel (the star and the service icon on graded black) rather than a grey
 * box — those slots are where the designer's films go.
 */
export const MediaPanel: React.FC<{
  media: Media;
  icon: IconKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
}> = ({ media, icon, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority }) => {
  // A caller that positions the panel absolutely must not also get
  // `relative`: both are `position`, and whichever Tailwind emits last wins,
  // collapsing the panel to zero height.
  const position = /(^|\s)(absolute|fixed)(\s|$)/.test(className) ? '' : 'relative ';
  const base = `${position}overflow-hidden rounded-[28px] ${className}`;

  if (!media.src) {
    return (
      <div
        role="img"
        aria-label={media.alt}
        className={`${base} bg-[#0A0C0C] bg-[radial-gradient(120%_90%_at_70%_20%,rgba(206,162,90,0.28)_0%,rgba(10,12,12,0)_55%)]`}
      >
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <StarMark className="absolute -right-10 -bottom-12 h-[70%] text-white/[0.06]" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid place-items-center w-20 h-20 rounded-full border border-[#CEA25A]/40 bg-[#CEA25A]/10 backdrop-blur-sm">
            <ServiceIcon icon={icon} className="w-8 h-8 text-[#CEA25A]" />
          </span>
        </div>
      </div>
    );
  }

  if (media.kind === 'video') {
    return (
      <div className={`${base} bg-[#0A0C0C]`}>
        <video
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={media.alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    );
  }

  if (media.fit === 'contain') {
    return (
      <div className={`${base} bg-[#EDEBE6] dark:bg-[#15181A]`}>
        <Photo
          src={media.src}
          alt={media.alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 w-full h-full object-contain p-6 sm:p-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.18)]"
        />
      </div>
    );
  }

  return (
    <div className={`${base} bg-[#0A0C0C]`}>
      <Photo
        src={media.src}
        alt={media.alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
};
