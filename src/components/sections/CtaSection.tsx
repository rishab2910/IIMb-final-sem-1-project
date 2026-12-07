import React from 'react';
import { BRAND_IMAGES } from '../../data/assets';
import { BUSINESS_INFO } from '../../data/business';
import { BurgerStickerVector, JellyWave, OrderBlobButton } from '../BurgerVectors';
import { StickerPeel } from '../StickerPeel';
import { SplitText } from '../SplitText';
import { ScrollFade } from '../ScrollFade';

export function CtaSection() {
  return (
    <section id="cta" className="h-fit w-full pt-[18vw] max-md:pt-[18vw] overflow-clip relative bg-[#0b0b0b] text-beige">
      <JellyWave fill="#FFD750" />

      <div className="min-h-screen my-[6vw] mt-0 flex items-center justify-between px-[2.5vw] max-md:px-[4vw] w-full relative max-md:my-[4vw] max-md:min-h-fit max-md:flex-col max-md:gap-[8vw]">
        <div className="absolute z-50 bottom-[1vw] max-md:top-[2vw] max-md:bottom-auto max-md:right-[4vw] -rotate-20 left-[44%] max-md:left-auto w-[14vw] max-md:w-[24vw] h-auto">
          <StickerPeel rotate={-25}>
            <BurgerStickerVector className="w-full h-auto" />
          </StickerPeel>
        </div>

        <div className="w-[52vw] flex items-start gap-[2vw] justify-center flex-col h-full max-md:w-full max-md:gap-[4vw] max-md:items-center max-md:h-fit">
          <p className="text-red -rotate-7 ml-[.5vw] uppercase text-stroke-180 font-modak leading-[.9]! text60 max-md:rotate-0 max-md:ml-0">
            FEEL IT
          </p>

          <SplitText
            as="h2"
            className="text-red text-stroke-180 heading300 uppercase leading-[.75] max-md:leading-[.85]! max-md:text-[14vw] max-md:text-center"
            split="words"
            scrollStart="top 88%"
          >
            {'feel the\nChange'}
          </SplitText>

          <ScrollFade delay={0.2}>
            <p className="text40 w-[34vw] font-mouse-memoirs text-beige leading-[1.1] max-md:w-full max-md:text-[5vw] max-md:text-center uppercase">
              Drop by Gol Maidan opposite Madhuban Hotel after 5:30 PM, browse our menu, or connect through our verified channels below.
            </p>
          </ScrollFade>

          <div className="max-md:w-full max-md:flex max-md:justify-center pt-2">
            <OrderBlobButton label="Full Menu" to="/menu" />
          </div>

          {/* Verified External Channels */}
          <div className="flex flex-wrap items-center gap-3 pt-2 max-md:justify-center">
            <a
              href={BUSINESS_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[4.2vw] px-4 py-2 rounded-full border border-beige/35 text-beige hover:bg-beige hover:text-black transition-colors min-h-[44px] flex items-center"
            >
              Google Maps Directions
            </a>
            <a
              href={BUSINESS_INFO.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[4.2vw] px-4 py-2 rounded-full border border-beige/35 text-beige hover:bg-red hover:text-white hover:border-red transition-colors min-h-[44px] flex items-center"
            >
              @burgerhood.unr
            </a>
            <a
              href={BUSINESS_INFO.links.justdial}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[4.2vw] px-4 py-2 rounded-full border border-beige/35 text-beige hover:bg-mustard hover:text-black hover:border-mustard transition-colors min-h-[44px] flex items-center"
            >
              Justdial Listing
            </a>
          </div>
        </div>

        <div className="w-[42vw] rounded-[2vw] overflow-hidden h-[56vw] max-md:w-full max-md:h-[52vh] max-md:rounded-[4vw] border-2 border-white/20">
          <img
            src={BRAND_IMAGES.ctaStack}
            alt="Hands holding Burger Hood Istanbul Drift burger"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
