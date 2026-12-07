import React from 'react';
import { BRAND_IMAGES } from '../../data/assets';
import { JellyWave } from '../BurgerVectors';

export function CheesyBannerSection() {
  return (
    <div className="h-[140vh] max-md:h-[68vh] w-full relative overflow-hidden bg-maroon">
      <JellyWave fill="#F91814" />
      <JellyWave fill="#0b0b0b" flip />
      <img
        src={BRAND_IMAGES.cheesyBanner}
        alt="Rich orange cheese sauce poured over a grilled Burger Hood burger"
        className="h-full w-full object-cover object-center"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
