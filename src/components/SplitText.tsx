import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  split?: 'words' | 'chars';
  stagger?: number;
  duration?: number;
  ease?: string;
  scroll?: boolean;
  scrollStart?: string;
  once?: boolean;
}

export function SplitText({
  children,
  as: Tag = 'span',
  className = '',
  delay = 0,
  split = 'words',
  stagger = 0.055,
  duration = 0.72,
  ease = 'back.out(2.35)',
  scroll = true,
  scrollStart = 'top 88%',
  once = true,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const { isLoaderFinished } = useApp();

  const tokens = useMemo(() => {
    if (!children) return [];
    if (split === 'chars') return [...children];
    return children.split(/(\s+)/).filter((t) => t.length > 0);
  }, [children, split]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !tokens.length || !isLoaderFinished) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        normalMotion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion;
        const pops = el.querySelectorAll('[data-pop="true"]');
        if (!pops.length) return;

        const animateIn = () => {
          if (reduceMotion) {
            gsap.fromTo(
              pops,
              { opacity: 0 },
              { opacity: 1, duration: 0.35, delay, ease: 'power1.out', stagger: 0.02, overwrite: 'auto' }
            );
          } else {
            gsap.fromTo(
              pops,
              {
                opacity: 0,
                scale: 0,
                y: () => gsap.utils.random(18, 40),
                rotation: () => gsap.utils.random(-16, 16),
                transformOrigin: '50% 90%',
                force3D: true,
              },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                rotation: 0,
                delay,
                duration,
                ease,
                stagger,
                overwrite: 'auto',
              }
            );
          }
        };

        if (scroll) {
          gsap.set(pops, { opacity: 0 });
          ScrollTrigger.create({
            trigger: el,
            start: scrollStart,
            once,
            onEnter: animateIn,
          });
        } else {
          animateIn();
        }
      }
    );

    return () => mm.revert();
  }, [tokens, delay, stagger, duration, ease, scroll, scrollStart, once, isLoaderFinished]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {tokens.map((tok, i) => {
          if (tok === '\n') return <br key={`br-${i}`} />;
          if (/^\s+$/.test(tok)) return <span key={`sp-${i}`}> </span>;
          return (
            <span
              key={`tok-${i}-${tok}`}
              data-pop="true"
              className="inline-block will-change-transform"
              style={{ opacity: isLoaderFinished ? undefined : 0 }}
            >
              {tok}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
