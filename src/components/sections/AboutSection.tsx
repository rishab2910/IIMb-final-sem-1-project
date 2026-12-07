import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BRAND_IMAGES } from '../../data/assets';
import { SplitText } from '../SplitText';
import { ScrollFade } from '../ScrollFade';
import { BurgerStickerVector, OrderBlobButton } from '../BurgerVectors';
import { StickerPeel } from '../StickerPeel';

const COLLAGE_PHOTOS = [
  {
    src: BRAND_IMAGES.crispyBurger,
    baseRotate: 5,
    desktopRotateClass: 'md:rotate-[5deg]',
    mobileClass: 'max-md:-rotate-12 max-md:translate-y-[3vw]',
    alt: 'Crispy fried chicken drumsticks, glazed wings, and loaded fries at Burger Hood',
  },
  {
    src: BRAND_IMAGES.cheesyBanner,
    baseRotate: -5,
    desktopRotateClass: 'md:rotate-[-5deg]',
    mobileClass: 'max-md:-translate-y-[6vw] max-md:z-10',
    alt: 'Hot orange cheese sauce poured over a grilled Burger Hood burger',
  },
  {
    src: BRAND_IMAGES.periFries,
    baseRotate: 8,
    desktopRotateClass: 'md:rotate-[8deg]',
    mobileClass: 'max-md:rotate-12 max-md:translate-y-[3vw]',
    alt: 'Cheesy Fries topped with herbs in a kraft tray at Burger Hood',
  },
];

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cards = root.querySelectorAll<HTMLElement>('.media-item');
    const cleanups: (() => void)[] = [];

    cards.forEach((card, idx) => {
      const baseRot = COLLAGE_PHOTOS[idx].baseRotate;
      let lastX = 0;
      let lastY = 0;
      let vx = 0;
      let vy = 0;

      const onMove = (e: MouseEvent) => {
        vx = e.clientX - lastX;
        vy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        gsap.to(card, {
          x: Math.max(-24, Math.min(24, vx * 1.4)),
          y: Math.max(-24, Math.min(24, vy * 1.4)),
          rotation: baseRot + Math.max(-10, Math.min(10, vx * 0.5)),
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const onEnter = (e: MouseEvent) => {
        lastX = e.clientX;
        lastY = e.clientY;
        vx = 0;
        vy = 0;
      };

      const onLeave = () => {
        gsap.to(card, {
          x: 0,
          y: 0,
          rotation: baseRot,
          duration: 0.75,
          ease: 'elastic.out(1, 0.45)',
          overwrite: 'auto',
        });
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      id="about"
      className="h-fit bg-[#0b0b0b] overflow-clip self relative z-100 text-center space-y-[2vw] w-full max-md:space-y-[6vw] py-[6vw]"
    >
      <div className="space-y-[1vw] relative max-md:space-y-[6vw]">
        <p className="text-red z-100 max-md:rotate-0 relative top-[-1vw] max-md:top-0 -rotate-5 text-stroke-180 w-full text-center mx-auto text-[2.8vw] font-modak leading-[.9]! max-md:text-[8vw] max-md:w-fit max-md:mx-auto uppercase">
          TOP CLASSIC
        </p>

        <SplitText
          as="h2"
          className="text-stroke-180 max-md:w-full w-[70%] text-center mx-auto leading-[.75]! text-red heading300 uppercase"
          split="words"
          scrollStart="top 86%"
        >
          juicy cheesy fully Loaded
        </SplitText>

        <p className="text-beige text40 w-[48%] mt-[2vw] leading-[1.1] mx-auto max-md:w-[90%] uppercase">
          <ScrollFade delay={0.2}>
            Burger Hood brings Gol Maidan a fast-food corner built for freshly cooked burgers, quick sides, and evening hangouts from 5:30 PM.
          </ScrollFade>
        </p>
      </div>

      <div className="mx-auto mt-[2vw] mb-[4vw] w-full max-md:mt-[6vw] max-md:mb-[8vw]">
        <OrderBlobButton label="Explore Menu" to="/menu" />
      </div>

      <div
        ref={containerRef}
        className="relative grid h-fit w-full place-items-center px-[10vw] pb-[6vw] max-md:px-[4vw] max-md:pb-[12vw]"
      >
        <div className="absolute w-[14vw] max-md:w-[24vw] h-auto top-[-11vw] max-md:top-[-24vw] left-[5vw] max-md:-left-[2vw] z-50">
          <StickerPeel rotate={20}>
            <BurgerStickerVector className="w-full h-auto" />
          </StickerPeel>
        </div>

        <div className="grid grid-cols-3 gap-[1vw] justify-center mx-auto max-w-[70vw] max-md:flex max-md:flex-row max-md:flex-nowrap max-md:items-end max-md:justify-center max-md:gap-[2vw] max-md:w-full max-md:pt-[4vw] max-md:pb-[2vw]">
          {COLLAGE_PHOTOS.map((photo, idx) => (
            <div
              key={idx}
              className={`h-[25vw] w-[20vw] rounded-[4%] overflow-hidden media-item max-md:origin-bottom max-md:w-[30vw] max-md:h-[36vw] max-md:shrink-0 border-2 border-white/25 ${photo.desktopRotateClass} ${photo.mobileClass}`}
              style={{ willChange: 'transform', cursor: 'pointer' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
