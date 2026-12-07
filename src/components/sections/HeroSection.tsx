import React from 'react';
import { useApp } from '../../context/AppContext';
import { ScrollFade } from '../ScrollFade';
import { SplitText } from '../SplitText';
import { HeroBurger3D } from '../HeroBurger3D';

export function HeroSection() {
  const { isLoaderFinished } = useApp();

  return (
    <section
      data-nav-dark="true"
      id="hero"
      className="h-screen min-h-[640px] w-full bg-[#0b0b0b] relative flex flex-col justify-between items-center pt-[7.5vw] pb-[2.2vw] max-md:pt-[31vw] max-md:h-[192vw] max-md:min-h-screen max-md:pb-[6vw] overflow-hidden"
    >
      {/* Top Oversized Headline & Tilted Stickers (Layered Behind Burger) */}
      <div className="w-fit h-fit relative z-10 pointer-events-none">
        <SplitText
          as="h1"
          className="text-[30vw] leading-[.8] text-center text-red text-stroke-180 font-mouse-memoirs max-md:text-[26vw] max-md:leading-[.85] uppercase"
          split="words"
          scroll={false}
        >
          THE BURGER
        </SplitText>

        <SplitText
          as="p"
          className="absolute top-[10%] left-[10%] text-mustard-dark z-10 rotate-15 max-md:rotate-0 max-md:top-[2%] max-md:left-[2%] text-stroke-180 text-center text-[2.8vw] font-modak leading-[.9]! max-md:text-[6vw] uppercase"
          delay={0.15}
          scroll={false}
        >
          {'CRISPY\nFRESH'}
        </SplitText>

        <SplitText
          as="p"
          className="absolute bottom-[10%] right-[10%] text-mustard-dark z-10 -rotate-15 max-md:rotate-0 max-md:bottom-[2%] max-md:right-[2%] text-stroke-180 text-center text-[2.8vw] font-modak leading-[.9]! max-md:text-[6vw] uppercase"
          delay={0.15}
          scroll={false}
        >
          {'BOLD\nFLAVOR'}
        </SplitText>
      </div>

      {/* Centered Interactive 3D WebGL Burger Stage (No Backdrop Circle / Halo) */}
      <div className="w-[40vw] h-[40vw] max-w-[560px] max-h-[560px] z-20 absolute top-[51%] -translate-y-[50%] left-1/2 -translate-x-1/2 max-md:w-[74vw] max-md:h-[74vw] max-md:top-[95vw] max-md:-translate-y-[50%]">
        <HeroBurger3D ready={isLoaderFinished} />
      </div>

      {/* Giant Brand Wordmark Overlay */}
      <SplitText
        as="p"
        className="text-center text-[9.4vw] max-md:text-[14.2vw] font-modak uppercase leading-[0.88] relative z-30 pointer-events-none text-stroke-180 text-[#F4A804] translate-y-[-2.6vw] max-md:translate-y-0 max-md:absolute max-md:top-[134vw] max-md:-translate-y-1/2 whitespace-nowrap"
        delay={0.5}
        scroll={false}
      >
        BURGER HOOD
      </SplitText>

      {/* Lower-Left & Lower-Right Compact Food Descriptions */}
      <div className="w-full px-[2vw] flex justify-between items-end z-30 pointer-events-none md:absolute md:bottom-[2.2vw] md:left-0 max-md:px-[5vw] max-md:flex-row max-md:items-end max-md:gap-[6vw] max-md:mt-auto">
        <ScrollFade delay={0.6} scrollStart="top 100%">
          <span className="text-beige/90 text-[1.05vw] max-md:text-[3.4vw] leading-[1.15] tracking-wide font-mouse-memoirs uppercase block max-w-[12.5vw] max-md:max-w-[42vw]">
            Flame-seared patties &amp; melted cheddar stacked hot.
          </span>
        </ScrollFade>
        <ScrollFade delay={0.7} scrollStart="top 100%">
          <span className="text-beige/90 text-[1.05vw] max-md:text-[3.4vw] leading-[1.15] tracking-wide font-mouse-memoirs uppercase block text-right max-w-[12.5vw] max-md:max-w-[42vw]">
            Crisp fresh crunch inside golden toasted sesame buns.
          </span>
        </ScrollFade>
      </div>
    </section>
  );
}

