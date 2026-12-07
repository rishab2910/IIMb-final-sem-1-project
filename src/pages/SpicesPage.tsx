import React, { useState } from 'react';
import { BUSINESS_INFO, SPICE_LAYERS } from '../data/business';
import { BRAND_IMAGES } from '../data/assets';
import {
  CheeseIllustration,
  JellyWave,
  LettuceIllustration,
  OrderBlobButton,
  PattyIllustration,
  TomatoIllustration,
} from '../components/BurgerVectors';
import { StickerPeel } from '../components/StickerPeel';
import { SplitText } from '../components/SplitText';
import { ScrollFade } from '../components/ScrollFade';

const LAYER_VISUALS = [
  PattyIllustration,
  CheeseIllustration,
  TomatoIllustration,
  LettuceIllustration,
  CheeseIllustration,
];

export function SpicesPage() {
  const [activeLayer, setActiveLayer] = useState(0);
  const SelectedIllustration = LAYER_VISUALS[activeLayer] ?? PattyIllustration;

  return (
    <div data-nav-dark="true" className="min-h-screen w-full bg-[#0b0b0b] text-beige overflow-x-clip">
      {/* Intro Section */}
      <section className="pt-[10vw] max-md:pt-[28vw] pb-[10vw] max-md:pb-[16vw] px-[2.5vw] max-md:px-[4vw] relative flex flex-col items-center text-center">
        <div className="pointer-events-none max-md:hidden absolute top-[12vw] left-[5vw] w-[11vw] z-20">
          <StickerPeel rotate={-12}>
            <TomatoIllustration className="w-full h-auto" />
          </StickerPeel>
        </div>
        <div className="pointer-events-none max-md:hidden absolute top-[14vw] right-[5vw] w-[12vw] z-20">
          <StickerPeel rotate={14}>
            <CheeseIllustration className="w-full h-auto" />
          </StickerPeel>
        </div>
        <div className="pointer-events-none max-md:hidden absolute bottom-[6vw] left-[8vw] w-[12vw] z-20">
          <StickerPeel rotate={8}>
            <LettuceIllustration className="w-full h-auto" />
          </StickerPeel>
        </div>
        <div className="pointer-events-none max-md:hidden absolute bottom-[6vw] right-[7vw] w-[13vw] z-20">
          <StickerPeel rotate={-10}>
            <PattyIllustration className="w-full h-auto" />
          </StickerPeel>
        </div>

        <p className="font-modak uppercase text-red text-stroke-180 text60 -rotate-6 max-md:rotate-0 leading-[.9]! mb-[1.2vw]">
          What&apos;s Inside
        </p>

        <SplitText
          as="h1"
          className="text-red text-stroke-180 heading300 uppercase leading-[.78] max-md:text-[20vw] max-md:leading-[.84]"
          split="words"
          scroll={false}
        >
          {'SIMPLE THINGS\nDONE RIGHT'}
        </SplitText>

        <ScrollFade delay={0.18}>
          <p className="font-mouse-memoirs uppercase text40 mt-[2.5vw] max-md:mt-[6vw] max-w-[46vw] max-md:max-w-full">
            Burgers and side items prepared fresh every evening from 5:30 PM onwards at {BUSINESS_INFO.shortAddress}.
          </p>
        </ScrollFade>
      </section>

      {/* Mustard Layer Showcase */}
      <section data-nav-light="true" className="relative bg-mustard pt-[14vw] max-md:pt-[22vw] pb-[10vw] max-md:pb-[16vw] px-[2.5vw] max-md:px-[4vw]">
        <JellyWave fill="#0b0b0b" />

        <div className="max-w-[92vw] mx-auto">
          <div className="text-center mb-[4vw] max-md:mb-[8vw]">
            <p className="font-modak uppercase text-red text-stroke-180 text60 leading-[.9]!">
              Every Burger Stack
            </p>
            <SplitText
              as="h2"
              className="text-red text-stroke-180 heading180 uppercase leading-[.84] max-md:text-[14vw]"
              split="words"
              scrollStart="top 88%"
            >
              {'FROM GRIDDLE\nTO BITE'}
            </SplitText>
          </div>

          {/* Interactive Layer Stack Inspector */}
          <div className="grid grid-cols-12 max-md:grid-cols-1 gap-[3vw] max-md:gap-[6vw] items-center">
            <div className="col-span-5 max-md:col-span-1 bg-[#141414] text-beige border-2 border-white/25 rounded-[2vw] max-md:rounded-[5vw] p-[3vw] max-md:p-[6vw] flex flex-col items-center text-center">
              <div className="w-[18vw] max-md:w-[46vw] h-[15vw] max-md:h-[36vw] flex items-center justify-center">
                <SelectedIllustration className="w-full h-auto" />
              </div>
              <span className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[3.8vw] bg-mustard text-black border border-black rounded-full px-4 py-1 mt-4">
                Layer 0{activeLayer + 1} · {SPICE_LAYERS[activeLayer].subtitle}
              </span>
              <h3 className="font-modak text-red text-stroke-small text-[2.6vw] max-md:text-[7.5vw] uppercase mt-2">
                {SPICE_LAYERS[activeLayer].title}
              </h3>
              <p className="font-mouse-memoirs uppercase text-[1.35vw] max-md:text-[4.4vw] mt-2 leading-snug">
                {SPICE_LAYERS[activeLayer].description}
              </p>
            </div>

            <div className="col-span-7 max-md:col-span-1 flex flex-col gap-3">
              {SPICE_LAYERS.map((layer, index) => {
                const isSelected = activeLayer === index;
                return (
                  <button
                    key={layer.title}
                    type="button"
                    onClick={() => setActiveLayer(index)}
                    className={`w-full text-left border-2 border-white/25 rounded-[1.2vw] max-md:rounded-[3.5vw] p-[1.5vw] max-md:p-[4.5vw] transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-red text-white border-white translate-x-1'
                        : 'bg-[#141414] text-beige hover:bg-[#1f1f1f]'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mouse-memoirs uppercase text-[1vw] max-md:text-[3.6vw] block ${
                          isSelected ? 'text-mustard' : 'text-red'
                        }`}
                      >
                        0{index + 1} · {layer.subtitle}
                      </span>
                      <span className="font-modak uppercase text-[1.9vw] max-md:text-[5.8vw] leading-none block mt-0.5">
                        {layer.title}
                      </span>
                    </div>
                    <span className="font-mouse-memoirs uppercase text-[1.1vw] max-md:text-[3.6vw] border border-current rounded-full px-3.5 py-1 shrink-0">
                      {isSelected ? 'Active' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Showcase + Menu CTA */}
      <section className="py-[7vw] max-md:py-[14vw] px-[2.5vw] max-md:px-[4vw] bg-[#0b0b0b] text-beige">
        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-[3vw] max-md:gap-[8vw] items-center">
          <div className="rounded-[2vw] max-md:rounded-[5vw] overflow-hidden border-2 border-white/25 h-[38vw] max-md:h-[68vw]">
            <img
              src={BRAND_IMAGES.burgerWithHands}
              alt="Burger Hood Istanbul Drift burger held fresh in two hands"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex flex-col items-start max-md:items-center max-md:text-center gap-[1.8vw] max-md:gap-[4vw]">
            <p className="font-modak uppercase text-red text-stroke-180 text60 leading-[.9]!">
              Taste The Stack
            </p>
            <h2 className="font-mouse-memoirs uppercase text-red text-stroke-180 heading180 leading-[.85] max-md:text-[14vw]">
              READY TO ORDER?
            </h2>
            <p className="font-mouse-memoirs uppercase text40 max-w-[38vw] max-md:max-w-full">
              Browse Burger Hood&apos;s Gol Maidan menu categories, counter timings, and verified Ulhasnagar links.
            </p>
            <OrderBlobButton label="Full Menu" to="/menu" />
          </div>
        </div>
      </section>
    </div>
  );
}
