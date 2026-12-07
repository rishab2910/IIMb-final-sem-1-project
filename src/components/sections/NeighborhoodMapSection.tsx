import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { NEIGHBORHOOD_STOPS } from '../../data/business';
import { DeliveryBadgeVector, JellyWave } from '../BurgerVectors';
import { ScrollFade } from '../ScrollFade';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export function NeighborhoodMapSection() {
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const desktopTrackerRef = useRef<HTMLDivElement>(null);
  const desktopCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const mobileStageRef = useRef<HTMLDivElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const mobileTrackerRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Inertia hover on desktop stop cards
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cleanups: (() => void)[] = [];
    desktopCardRefs.current.forEach((card) => {
      if (!card) return;
      let lastX = 0;
      let lastY = 0;
      let vx = 0;
      let vy = 0;
      const baseRot = parseFloat(String(gsap.getProperty(card, 'rotation'))) || 0;

      const onMove = (e: MouseEvent) => {
        vx = e.clientX - lastX;
        vy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        gsap.to(card, {
          x: Math.max(-18, Math.min(18, vx * 1.2)),
          y: Math.max(-18, Math.min(18, vy * 1.2)),
          rotation: baseRot + Math.max(-8, Math.min(8, vx * 0.4)),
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
          duration: 0.7,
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

  // Desktop scroll path & pop-in cards
  useLayoutEffect(() => {
    const stage = desktopStageRef.current;
    const pathEl = desktopPathRef.current;
    const tracker = desktopTrackerRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        desktopCardRefs.current.forEach((c) => c && gsap.set(c, { opacity: 1, scale: 1 }));
        return;
      }

      const stConfig = { trigger: stage, start: '-10% top', end: '75%', scrub: 1, invalidateOnRefresh: true };
      const thresholds = [0.14, 0.28, 0.5, 0.68, 0.9];
      desktopCardRefs.current.forEach((c) => c && gsap.set(c, { opacity: 0, scale: 0.8, rotate: 0 }));
      const shown = Array(desktopCardRefs.current.length).fill(false);

      ScrollTrigger.create({
        ...stConfig,
        onUpdate: (self) => {
          const p = self.progress;
          thresholds.forEach((th, idx) => {
            const card = desktopCardRefs.current[idx];
            if (!card) return;
            if (p >= th && !shown[idx]) {
              gsap.fromTo(
                card,
                { opacity: 0, scale: 0.8, rotate: -12 + Math.random() * 24 },
                { opacity: 1, scale: 1.05, rotate: 4 - Math.random() * 8, duration: 0.45, ease: 'back.out(2.2)', overwrite: 'auto' }
              );
              shown[idx] = true;
            } else if (p < th && shown[idx]) {
              gsap.to(card, { opacity: 0, scale: 0.8, duration: 0.28, ease: 'back.in(1.2)', overwrite: 'auto' });
              shown[idx] = false;
            }
          });
        },
      });

      if (tracker && pathEl) {
        gsap.set(tracker, { xPercent: -50, yPercent: -50 });
        gsap.to(tracker, {
          motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5], autoRotate: true },
          ease: 'none',
          scrollTrigger: stConfig,
        });
      }
    }, stage);

    return () => ctx.revert();
  }, []);

  // Mobile scroll path & pop-in cards
  useLayoutEffect(() => {
    const stage = mobileStageRef.current;
    const pathEl = mobilePathRef.current;
    const tracker = mobileTrackerRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        mobileCardRefs.current.forEach((c) => c && gsap.set(c, { opacity: 1, scale: 1, y: 0 }));
        return;
      }

      mobileCardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, { opacity: 0, scale: 0.85, y: 40 });
        ScrollTrigger.create({
          trigger: card,
          start: 'top 76%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              card,
              { opacity: 0, scale: 0.85, rotate: -8 + Math.random() * 16, y: 40 },
              { opacity: 1, scale: 1, rotate: 3 - Math.random() * 6, y: 0, duration: 0.45, ease: 'back.out(2.1)' }
            );
          },
        });
      });

      if (tracker && pathEl) {
        gsap.set(tracker, { xPercent: -50, yPercent: -50 });
        gsap.to(tracker, {
          motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5], autoRotate: false },
          ease: 'none',
          scrollTrigger: { trigger: stage, start: '-5% center', end: '95% center', scrub: 1 },
        });
      }
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Desktop Mustard Trail */}
      <section id="map-desktop" data-nav-light="true" className="h-fit max-md:hidden overflow-hidden w-full bg-mustard relative">
        <JellyWave fill="#0b0b0b" />

        <div
          ref={desktopTrackerRef}
          className="pointer-events-none absolute left-0 top-0 w-[10vw]"
          style={{ zIndex: 2 }}
        >
          <DeliveryBadgeVector className="h-full w-full" />
        </div>

        <div ref={desktopStageRef} className="relative self h-[163vw] w-full">
          <div className="absolute top-0 left-0 h-full w-full pointer-events-none">
            <svg
              className="h-full w-full object-cover"
              width="1728"
              height="2176"
              viewBox="0 0 1728 2176"
              fill="none"
              aria-hidden="true"
            >
              <path
                ref={desktopPathRef}
                d="M500 -139C557 -139 1550.43 364.378 1610.6 653.93C1745.6 1303.59 -160.566 551.165 -11.7069 1197.36C117.259 1757.21 1470.1 925.826 1474.12 1502.33C1478.15 2080.14 63.7084 1375.34 -11.707 1896.78C-107.419 2558.55 1928.5 2042.5 1928.5 2042.5"
                stroke="#F4A804"
                strokeOpacity="0.55"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="42 42"
              />
            </svg>
          </div>

          <div className="space-y-[2vw] mt-[14vw] relative z-10">
            <p className="text-mustard-dark -rotate-7 ml-[1vw] -translate-y-[4vw] uppercase text-stroke-180 text-[2.8vw] font-modak leading-[.9]!">
              take away
            </p>
            <h2 className="text-white text-stroke-180-mustard heading300 w-[62vw] leading-[.82] uppercase">
              QUALITY THAT TRAVELS WITH YOU
            </h2>
            <ScrollFade delay={0.2}>
              <p className="text40 w-[34vw] ml-[1vw] text-black font-mouse-memoirs leading-[1.1] uppercase">
                Freshly packed burgers and crispy sides from Gol Maidan, Ulhasnagar No. 1. Built to stay hot and crunchy wherever the evening takes you.
              </p>
            </ScrollFade>
          </div>

          {NEIGHBORHOOD_STOPS.map((stop, idx) => (
            <div
              key={stop.id}
              ref={(el) => {
                desktopCardRefs.current[idx] = el;
              }}
              className={stop.containerClass}
              style={{ cursor: 'pointer', willChange: 'transform' }}
            >
              <p className={stop.noteClass}>{stop.label}</p>
              <div className="w-[15vw] rounded-[1.2vw] overflow-hidden h-[18vw] border-2 border-white">
                <img
                  src={stop.image}
                  alt={stop.alt}
                  className="h-full w-full object-cover"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[1.25vw] w-[16vw] text-beige font-mouse-memoirs uppercase leading-[1.1] bg-[#0b0b0b]/95 border border-white/20 px-3 py-2 rounded-[0.8vw]">
                {stop.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Mustard Trail */}
      <section
        id="map-mobile"
        data-nav-light="true"
        className="h-fit hidden space-y-[5vw] max-md:block relative min-h-screen w-full bg-mustard overflow-hidden pb-[18vw]"
      >
        <JellyWave fill="#0b0b0b" />

        <div className="space-y-[4vw] mt-[26vw] relative z-10 px-[4vw]">
          <h2 className="text-white text-center w-full text-stroke-180-mustard heading300 uppercase leading-[.85]">
            A story in every bite.
          </h2>
          <p className="text40 mx-auto text-center w-[82%] text-black font-mouse-memoirs leading-[1.1] uppercase">
            Opposite Madhuban Hotel, Gol Maidan · Serving hot burgers in Ulhasnagar from 5:30 PM.
          </p>
        </div>

        <div ref={mobileStageRef} className="flex flex-col relative gap-[18vw] items-center mt-[16vw] pb-[10vw]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[88%] w-[2vw] flex items-center pointer-events-none z-0">
            <svg width="6" height="100%" viewBox="0 0 6 1000" className="h-full w-full" fill="none" preserveAspectRatio="none">
              <path
                ref={mobilePathRef}
                d="M3 0 L3 1000"
                stroke="#F4A804"
                strokeOpacity="0.7"
                strokeWidth="4"
                strokeDasharray="10 14"
              />
            </svg>
          </div>

          <div
            ref={mobileTrackerRef}
            className="pointer-events-none absolute left-0 top-0 w-[18vw] will-change-transform"
            style={{ zIndex: 2 }}
          >
            <DeliveryBadgeVector className="h-full w-full" />
          </div>

          {NEIGHBORHOOD_STOPS.map((stop, idx) => (
            <div
              key={stop.id}
              ref={(el) => {
                mobileCardRefs.current[idx] = el;
              }}
              className="flex flex-col items-center space-y-[3vw] w-fit relative z-10"
              style={{ cursor: 'pointer', willChange: 'transform' }}
            >
              <p className="uppercase text-stroke-small text-[8vw] font-modak text-red leading-snug">
                {stop.label}
              </p>
              <div className="w-[64vw] h-[48vw] rounded-[5vw] overflow-hidden mx-auto bg-white border-2 border-white">
                <img
                  src={stop.image}
                  alt={stop.alt}
                  className="h-full w-full object-cover"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[4.8vw] w-[78%] text-beige uppercase font-mouse-memoirs leading-[1.15] text-center bg-[#0b0b0b]/95 border border-white/20 px-4 py-2 rounded-[3vw]">
                {stop.note}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
