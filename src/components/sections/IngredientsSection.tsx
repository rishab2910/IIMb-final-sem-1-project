import React, { useEffect, useRef } from 'react';
import { SplitText } from '../SplitText';
import {
  CheeseIllustration,
  LettuceIllustration,
  PattyIllustration,
  TomatoIllustration,
} from '../BurgerVectors';

const FLOATING_LAYERS = [
  {
    id: 'tomato',
    Comp: TomatoIllustration,
    style: 'w-[16vw] max-md:w-[24vw] h-auto absolute right-[15vw] max-md:right-[5vw] top-[18vw] max-md:top-[25vw] z-10',
    factor: -0.07,
  },
  {
    id: 'cheese',
    Comp: CheeseIllustration,
    style: 'w-[21vw] max-md:w-[30vw] h-auto absolute left-[14vw] max-md:left-[5vw] top-[37vw] max-md:top-[62vw] z-20',
    factor: -0.05,
  },
  {
    id: 'patty',
    Comp: PattyIllustration,
    style: 'w-[19vw] max-md:w-[28vw] h-auto absolute right-[16vw] max-md:right-[5vw] bottom-[-2vw] max-md:bottom-[-6vw] z-30',
    factor: -0.09,
  },
  {
    id: 'lettuce',
    Comp: LettuceIllustration,
    style: 'w-[22vw] max-md:w-[34vw] h-auto absolute left-[15vw] max-md:left-[5vw] top-[5vw] max-md:top-[18vw] z-40',
    factor: -0.06,
  },
];

export function IngredientsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const sec = sectionRef.current;
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        const delta = window.innerHeight - rect.top;
        if (delta > 0 && rect.bottom > -200) {
          FLOATING_LAYERS.forEach((layer, idx) => {
            const el = layerRefs.current[idx];
            if (el) {
              el.style.transform = `translate3d(0, ${delta * layer.factor}px, 0)`;
            }
          });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="h-fit max-md:h-fit max-md:py-[14vw] w-full px-[2.5vw] py-[5vw] relative overflow-hidden bg-[#0b0b0b]"
    >
      <div className="h-fit pt-[2vw] relative z-100 space-y-[3vw] w-full max-md:space-y-[6vw]">
        <p className="text-red -rotate-7 max-md:rotate-0 mx-auto uppercase text-stroke-180 text-center text-[2.8vw] max-md:text-[8vw] font-modak leading-[.9]!">
          Pure quality
        </p>

        <div className="max-md:mt-[10vw] flex flex-col gap-[1vw] w-full items-center justify-center">
          {['Every Layer', 'Packed With', 'Signature', 'Flavor'].map((line) => (
            <p
              key={line}
              className="heading300 mx-auto text-center w-[60vw] max-md:w-full leading-[.75] uppercase text-stroke-180 text-red"
            >
              <SplitText>{line}</SplitText>
            </p>
          ))}
        </div>

        {FLOATING_LAYERS.map(({ id, Comp, style }, idx) => (
          <div
            key={id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            className={style}
            style={{ willChange: 'transform' }}
          >
            <Comp className="h-full w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
