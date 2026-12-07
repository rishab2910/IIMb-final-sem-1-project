import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StickerPeelProps {
  children: React.ReactNode;
  rotate?: number;
  peelDirection?: number;
  className?: string;
}

export function StickerPeel({
  children,
  rotate = 18,
  peelDirection = 0,
  className = '',
}: StickerPeelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.setProperty('--peel-amount', '0');
      return;
    }

    const state = { peel: 0.85 };
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 95%',
        end: 'top 35%',
        scrub: 1,
      },
    });
    tl.to(state, {
      peel: 0,
      ease: 'none',
      onUpdate: () => {
        el.style.setProperty('--peel-amount', String(state.peel));
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  const cssVars = {
    '--sticker-rotate': `${rotate}deg`,
    '--sticker-p': '20%',
    '--peel-direction': `${peelDirection}deg`,
    '--peel-amount': hovered ? '0.28' : '0',
  } as React.CSSProperties;

  return (
    <div ref={wrapperRef} className={className} style={cssVars}>
      <div
        ref={containerRef}
        className="sticker-container cursor-pointer transition-transform duration-300 hover:scale-105"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="sticker-main">
          <div className="sticker-image">{children}</div>
        </div>
        <div className="flap" aria-hidden="true">
          <div className="flap-image">{children}</div>
        </div>
      </div>
    </div>
  );
}
