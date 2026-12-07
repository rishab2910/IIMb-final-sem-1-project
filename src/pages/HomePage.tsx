import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { CrimsonEyesSection } from '../components/sections/CrimsonEyesSection';
import { CheesyBannerSection } from '../components/sections/CheesyBannerSection';
import { IngredientsSection } from '../components/sections/IngredientsSection';
import { NeighborhoodMapSection } from '../components/sections/NeighborhoodMapSection';
import { CtaSection } from '../components/sections/CtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CrimsonEyesSection />
      <CheesyBannerSection />
      <IngredientsSection />
      <NeighborhoodMapSection />
      <CtaSection />
    </>
  );
}
