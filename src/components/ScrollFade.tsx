import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function ScrollFade({
  children,
  delay = 0,
  className = '',
  scrollStart = 'top 90%',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  scrollStart?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { isLoaderFinished } = useApp();

  useEffect(() => {
    const el = ref.current;
    if (!el || !isLoaderFinished) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [delay, scrollStart, isLoaderFinished]);

  return (
    <span ref={ref} className={`inline-block ${className}`} style={{ opacity: isLoaderFinished ? undefined : 0 }}>
      {children}
    </span>
  );
}
