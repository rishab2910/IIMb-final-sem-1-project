import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppRoute, useApp } from '../context/AppContext';
import { BUSINESS_INFO } from '../data/business';
import { FlipText } from './FlipText';
import { ScrollFade } from './ScrollFade';
import { SplitText } from './SplitText';
import {
  CheeseIllustration,
  LettuceIllustration,
  PattyIllustration,
  TomatoIllustration,
} from './BurgerVectors';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const { navigate } = useApp();
  const footerRef = useRef<HTMLElement>(null);
  const lineDesktopRef = useRef<HTMLDivElement>(null);
  const lineMobileRef = useRef<HTMLDivElement>(null);
  const juggleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    [lineDesktopRef.current, lineMobileRef.current].forEach((lineEl) => {
      if (!lineEl) return;
      if (prefersReduced) {
        gsap.set(lineEl, { scaleX: 1 });
        return;
      }
      gsap.fromTo(
        lineEl,
        { scaleX: 0, transformOrigin: '0% 50%' },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: lineEl, start: 'top 94%', once: true },
        }
      );
    });
  }, []);

  useLayoutEffect(() => {
    const root = footerRef.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);

    mm.add(
      {
        isDesktop: '(min-width: 769px)',
        isMobile: '(max-width: 768px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const isMobile = context.conditions?.isMobile;
        const reduceMotion = context.conditions?.reduceMotion;
        const items = juggleRefs.current.filter(Boolean) as HTMLDivElement[];
        if (!items.length) return;

        const cfg = isMobile
          ? { restVH: 8, apex: [12, 18], driftStart: [1, 3], driftEnd: [5, 10], upDur: [0.7, 0.95], grav: [1.08, 1.18], spin: [80, 180], delay: [0.12, 0.38], stagger: 0.4, scale: 1.25 }
          : { restVH: 22, apex: [36, 56], driftStart: [2, 7], driftEnd: [8, 22], upDur: [0.9, 1.3], grav: [1.15, 1.5], spin: [220, 560], delay: [0.2, 0.85], stagger: 0.52, scale: 1 };

        gsap.set(root, { '--juggle-scale': String(cfg.scale) });
        gsap.set(items, {
          xPercent: -50,
          x: 0,
          y: `${cfg.restVH}vh`,
          rotation: 0,
          opacity: 0,
          scale: 0.9,
          transformOrigin: '50% 50%',
          force3D: true,
        });

        if (reduceMotion) {
          items.forEach((el, idx) => {
            gsap.to(el, { y: isMobile ? '-6vh' : '-12vh', opacity: 1, scale: 1, duration: 0.6, delay: idx * 0.1 });
          });
          return;
        }

        const activeTimelines = new Set<gsap.core.Timeline>();
        const delayedCalls: gsap.core.Tween[] = [];

        const launch = (el: HTMLDivElement) => {
          const apex = gsap.utils.random(cfg.apex[0], cfg.apex[1]);
          const dir = Math.random() > 0.5 ? 1 : -1;
          const xStart = -(gsap.utils.random(cfg.driftStart[0], cfg.driftStart[1]) * dir);
          const xEnd = gsap.utils.random(cfg.driftEnd[0], cfg.driftEnd[1]) * dir;
          const up = gsap.utils.random(cfg.upDur[0], cfg.upDur[1]);
          const down = up * gsap.utils.random(cfg.grav[0], cfg.grav[1]);
          const total = up + down;
          const spin = gsap.utils.random(cfg.spin[0], cfg.spin[1]) * (Math.random() > 0.5 ? 1 : -1);
          const pause = gsap.utils.random(cfg.delay[0], cfg.delay[1]);

          gsap.set(el, { x: `${xStart}vw`, y: `${cfg.restVH}vh`, rotation: 0, opacity: 0, scale: 0.9 });

          const tl = gsap.timeline({
            defaults: { overwrite: 'auto' },
            onComplete: () => {
              activeTimelines.delete(tl);
              delayedCalls.push(gsap.delayedCall(pause, () => launch(el)));
            },
          });
          activeTimelines.add(tl);

          tl.to(el, { opacity: 1, scale: 1, duration: 0.18, ease: 'power1.out' }, 0)
            .to(el, { y: `${-apex}vh`, duration: up, ease: 'power2.out' }, 0)
            .to(el, { y: `${cfg.restVH}vh`, duration: down, ease: 'power2.in' }, up)
            .to(el, { x: `${xEnd}vw`, duration: total, ease: 'sine.inOut' }, 0)
            .to(el, { rotation: spin, duration: total, ease: 'none' }, 0)
            .to(el, { opacity: 0, duration: 0.25, ease: 'power1.in' }, total - 0.25);
        };

        items.forEach((el, idx) => {
          const startDelay = idx * cfg.stagger + gsap.utils.random(0, 0.35);
          delayedCalls.push(gsap.delayedCall(startDelay, () => launch(el)));
        });

        return () => {
          delayedCalls.forEach((d) => d.kill());
          activeTimelines.forEach((tl) => tl.kill());
          activeTimelines.clear();
        };
      }
    );

    return () => mm.revert();
  }, []);

  const navLinks: { label: string; to: AppRoute }[] = [
    { label: 'Home', to: '/' },
    { label: 'Menu', to: '/menu' },
    { label: 'Craft', to: '/spices' },
    { label: 'Contact', to: '/contact' },
    { label: 'Terms', to: '/terms' },
    { label: 'Privacy', to: '/privacy' },
  ];

  const lanes = [
    { Comp: LettuceIllustration, size: 11, lane: 12 },
    { Comp: TomatoIllustration, size: 9, lane: 34 },
    { Comp: CheeseIllustration, size: 12, lane: 56 },
    { Comp: PattyIllustration, size: 13, lane: 80 },
  ];

  return (
    <footer ref={footerRef} className="h-fit w-full overflow-hidden self relative bg-[#0b0b0b] text-beige">
      {/* Top Link Row */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-[2vw] pb-[1vw] max-md:flex-col max-md:items-center max-md:gap-[4vw] max-md:pb-[6vw]">
        <nav className="flex flex-wrap items-center justify-center gap-x-[2vw] gap-y-[.6vw] max-md:gap-x-[5vw] max-md:gap-y-[2vw]" aria-label="Footer navigation">
          {navLinks.map((lnk) => (
            <a
              key={lnk.label}
              href={`#${lnk.to}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(lnk.to);
              }}
              className="text40 uppercase font-mouse-memoirs text-beige hover:text-mustard transition-colors"
            >
              <ScrollFade>
                <FlipText>{lnk.label}</FlipText>
              </ScrollFade>
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-x-[1.6vw] gap-y-[.6vw] max-md:gap-x-[5vw]">
          <a
            href={BUSINESS_INFO.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text40 uppercase font-mouse-memoirs text-beige hover:text-mustard transition-colors"
          >
            <FlipText>Instagram</FlipText>
          </a>
          <a
            href={BUSINESS_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="text40 uppercase font-mouse-memoirs text-beige hover:text-mustard transition-colors"
          >
            <FlipText>Maps</FlipText>
          </a>
          <a
            href={BUSINESS_INFO.links.justdial}
            target="_blank"
            rel="noopener noreferrer"
            className="text40 uppercase font-mouse-memoirs text-beige hover:text-mustard transition-colors"
          >
            <FlipText>Justdial</FlipText>
          </a>
          <ScrollFade delay={0.15}>
            <p className="text40 max-md:hidden uppercase opacity-80 font-mouse-memoirs">
              © {new Date().getFullYear()} BURGER HOOD · All rights reserved
            </p>
          </ScrollFade>
        </div>
      </div>

      {/* Animated Hairline Divider */}
      <div className="relative z-30 max-md:hidden">
        <div ref={lineDesktopRef} className="h-[2px] w-full bg-white/25" />
      </div>

      <div className="relative z-30 max-md:hidden pt-[1vw] opacity-85 flex flex-wrap justify-between gap-4">
        <ScrollFade delay={0.15}>
          <p className="text40 uppercase font-mouse-memoirs">
            {BUSINESS_INFO.shortAddress} · {BUSINESS_INFO.hours}
          </p>
        </ScrollFade>
        <ScrollFade delay={0.2}>
          <p className="text40 uppercase font-mouse-memoirs">{BUSINESS_INFO.justdialSummary}</p>
        </ScrollFade>
      </div>

      {/* Massive Brand Wordmark + Juggling Ingredients */}
      <div className="mt-[8vw] relative min-h-[18vw] max-md:mt-[5vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0 z-20" aria-hidden="true">
          {lanes.map(({ Comp, size, lane }, idx) => (
            <div
              key={idx}
              ref={(el) => {
                juggleRefs.current[idx] = el;
              }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: `${lane}%`,
                width: `calc(${size}vw * var(--juggle-scale, 1))`,
                opacity: 0,
                userSelect: 'none',
                willChange: 'transform, opacity',
              }}
            >
              <Comp className="w-full h-auto" />
            </div>
          ))}
        </div>

        <SplitText
          as="h2"
          className="font-modak text-[14.5vw] max-md:text-[17vw] leading-[.65] translate-y-[3vw] max-md:translate-y-0 text-center text-red text-stroke z-10 relative whitespace-nowrap"
          split="chars"
          stagger={0.03}
          duration={0.75}
          ease="back.out(2.6)"
          scrollStart="top 94%"
        >
          BURGER HOOD
        </SplitText>

        <div className="relative hidden max-md:block z-30 mt-[10vw]">
          <div ref={lineMobileRef} className="h-[2px] w-full bg-white/25" />
        </div>

        <div className="relative z-30 pt-[1vw] max-md:pt-[4vw] md:hidden">
          <p className="text40 uppercase font-mouse-memoirs opacity-80 text-center space-y-1">
            <span className="block">{BUSINESS_INFO.shortAddress} · Opens 5:30 PM</span>
            <span className="block">© {new Date().getFullYear()} BURGER HOOD · All rights reserved</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
