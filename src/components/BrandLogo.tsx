import React from 'react';
import { BRAND_LOGO_ASSET } from '../data/assets';

interface BrandLogoProps {
  className?: string;
}

/**
 * Displays the authentic Burger Hood logo asset when present in `BRAND_LOGO_ASSET`,
 * preserving its original proportions without cropping, distortion, or recoloring.
 */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  if (BRAND_LOGO_ASSET) {
    return (
      <img
        src={BRAND_LOGO_ASSET}
        alt="Burger Hood logo"
        className={`block w-auto h-[4.1vw] max-md:h-[11vw] min-h-[38px] max-h-[74px] object-contain select-none ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <span
      className={`font-modak text-red text-stroke-small text-[3.4vw] max-md:text-[7.5vw] leading-none whitespace-nowrap inline-block ${className}`}
    >
      BURGER HOOD
    </span>
  );
}
