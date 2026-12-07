import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_IMAGES } from '../../data/assets';
import {
  BurgerStickerVector,
  FriesStickerVector,
  JellyWave,
} from '../BurgerVectors';
import { StickerPeel } from '../StickerPeel';
import { SplitText } from '../SplitText';
import { ScrollFade } from '../ScrollFade';

gsap.registerPlugin(ScrollTrigger);

export function CrimsonEyesSection() {
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftEl = leftPupilRef.current;
    const rightEl = rightPupilRef.current;
    if (!leftEl || !rightEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const setLeft = gsap.quickSetter(leftEl, 'rotation', 'deg');
    const setRight = gsap.quickSetter(rightEl, 'rotation', 'deg');

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - window.innerWidth / 2;
      const dy = e.clientY - window.innerHeight / 2;
      const angle = (180 / Math.PI) * Math.atan2(dy, dx) - 180;
      setLeft(angle);
      setRight(angle);
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      data-nav-dark="true"
      className="h-fit -mt-[15vw] max-md:-mt-[10vw] self flex items-center justify-center relative w-full bg-red"
    >
      <JellyWave fill="#0b0b0b" />

      <div className="h-fit relative mt-[15vw] max-md:mt-[10vw] flex flex-col items-center justify-center translate-y-[6vw] max-md:translate-y-[4vw] z-10 w-full overflow-hidden pb-[5vw] max-md:pb-[18vw]">
        <div className="w-[13vw] max-md:w-[24vw] h-auto absolute top-[5vw] max-md:top-[30vw] left-[5vw] max-md:-left-[2vw] z-50">
          <StickerPeel rotate={-16}>
            <FriesStickerVector className="w-full h-auto" />
          </StickerPeel>
        </div>

        <div className="w-[16vw] max-md:w-[30vw] h-auto absolute top-[20vw] max-md:top-[35vw] right-[2vw] max-md:-right-[4vw] z-50">
          <StickerPeel rotate={18}>
            <BurgerStickerVector className="w-full h-auto" />
          </StickerPeel>
        </div>

        <div className="relative z-20 w-full flex flex-col items-center">
          <p className="text-beige/90 absolute -rotate-8 max-md:rotate-0 text-center top-[5vw] max-md:top-[4vw] left-1/2 -translate-x-1/2 text-[2.8vw] max-md:text-[7vw] font-modak leading-[.9]! z-0 opacity-85 uppercase">
            EXPERIENCE
          </p>
          <SplitText
            as="h2"
            className="text-center heading300 uppercase max-md:text-[14vw] leading-[.75] w-full text-beige relative z-20 mt-[10vw] max-md:mt-[14vw]"
            split="words"
            scrollStart="top 88%"
          >
            {'food that\nfeels good'}
          </SplitText>
        </div>

        <div className="flex items-end justify-between w-full px-0 max-md:px-[4vw] max-md:flex-col max-md:items-center relative max-md:mt-[14vw]">
          <div className="max-md:static max-md:order-2 max-md:mt-[6vw] z-20 max-md:text-center">
            <p className="text-beige whitespace-nowrap font-mouse-memoirs uppercase leading-[1.1] text40 max-md:text-[6vw]">
              <ScrollFade>
                Veg & Classic
                <br />
                Burgers & Sides
                <br />
                Evening Counter
              </ScrollFade>
            </p>
          </div>

          <div className="h-auto translate-y-[4vw] max-md:translate-y-0 max-md:order-1 w-[62vw] max-md:w-[88vw] relative z-10 mx-auto">
            {/* Left Eye */}
            <div className="absolute top-[22%] left-[42%] max-md:left-[41%] -translate-x-1/2 z-20 pointer-events-none">
              <div className="w-[4.6vw] max-md:w-[10vw] mb-[.5vw] max-md:mb-[1.2vw] mx-auto flex items-center justify-center">
                <svg width="100%" viewBox="0 0 182 80" fill="none" aria-hidden="true">
                  <path
                    d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742"
                    stroke="white"
                    strokeWidth="17"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div
                className="bg-white flex items-center justify-center overflow-hidden mx-auto border-2 border-maroon"
                style={{ width: '5vw', height: '7.5vw', minWidth: '34px', minHeight: '48px', borderRadius: '50% / 60%' }}
              >
                <div className="relative bg-white" style={{ width: '70%', height: '75%', borderRadius: '50% / 60%' }}>
                  <div
                    ref={leftPupilRef}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '100%',
                      height: '2vw',
                      minHeight: '14px',
                      transform: 'translate(-50%,-50%) rotate(0deg)',
                      transformOrigin: '50% 50%',
                    }}
                  >
                    <div
                      style={{
                        width: '1.8vw',
                        height: '2.5vw',
                        minWidth: '12px',
                        minHeight: '17px',
                        borderRadius: '50% / 55%',
                        background: '#1b1b1b',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Eye */}
            <div className="absolute top-[22%] right-[42%] max-md:right-[41%] translate-x-1/2 z-20 pointer-events-none">
              <div className="w-[4.6vw] scale-x-[-1] max-md:w-[10vw] mb-[.5vw] max-md:mb-[1.2vw] mx-auto flex items-center justify-center">
                <svg width="100%" viewBox="0 0 182 80" fill="none" aria-hidden="true">
                  <path
                    d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742"
                    stroke="white"
                    strokeWidth="17"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div
                className="bg-white flex items-center justify-center overflow-hidden mx-auto border-2 border-maroon"
                style={{ width: '5vw', height: '7.5vw', minWidth: '34px', minHeight: '48px', borderRadius: '50% / 60%' }}
              >
                <div className="relative bg-white" style={{ width: '70%', height: '75%', borderRadius: '50% / 60%' }}>
                  <div
                    ref={rightPupilRef}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '100%',
                      height: '2vw',
                      minHeight: '14px',
                      transform: 'translate(-50%,-50%) rotate(0deg)',
                      transformOrigin: '50% 50%',
                    }}
                  >
                    <div
                      style={{
                        width: '1.8vw',
                        height: '2.5vw',
                        minWidth: '12px',
                        minHeight: '17px',
                        borderRadius: '50% / 55%',
                        background: '#1b1b1b',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <img
              src={BRAND_IMAGES.burgerWithHands}
              alt="Hands holding Burger Hood Istanbul Drift burger on branded paper"
              className="h-full w-full object-contain relative z-10 rounded-[2vw] [mask-image:radial-gradient(ellipse_at_center,black_68%,transparent_98%)]"
              onLoad={() => ScrollTrigger.refresh()}
              referrerPolicy="no-referrer"
            />

            <p className="text-mustard-dark absolute rotate-15 text-stroke-180 w-[10vw] max-md:w-[24vw] text-center bottom-[8vw] max-md:bottom-[6vw] right-[6vw] max-md:right-[4vw] text-[2.8vw] max-md:text-[6vw] font-modak leading-[.9]! z-30 uppercase">
              BOLD FLAVOR
            </p>
          </div>

          <div className="max-md:static max-md:order-3 max-md:mt-[4vw] z-20 max-md:text-center">
            <p className="text-beige font-mouse-memoirs uppercase leading-[1.1] text-right max-md:text-center text40 max-md:text-[6vw] whitespace-nowrap">
              <ScrollFade>
                Gol Maidan
                <br />
                Opens 5:30 PM
                <br />
                Made Fresh
              </ScrollFade>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
