import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useApp } from '../context/AppContext';

const CONFETTI = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  color: i % 3 === 0 ? '#ffd750' : i % 3 === 1 ? '#ffffff' : '#60A905',
  size: i % 2 === 0 ? 'w-2 h-2 md:w-3 md:h-3' : 'w-3 h-3 md:w-4 md:h-4',
}));

const BURGER_STAGES = [
  { label: 'STACKING THE BASE...', bottom: '0%', width: 'w-[94%]', height: 'h-[32%]', zIndex: 10, rotate: -2 },
  { label: 'SEARING THE CORE...', bottom: '5%', width: 'w-[98%]', height: 'h-[32%]', zIndex: 11, rotate: 2 },
  { label: 'ADDING FRESH CRUNCH...', bottom: '11%', width: 'w-[94%]', height: 'h-[26%]', zIndex: 12, rotate: -1 },
  { label: 'LAYERING THE MELT...', bottom: '17%', width: 'w-[90%]', height: 'h-[28%]', zIndex: 13, rotate: 1 },
  { label: 'FINISHING THE STACK...', bottom: '23%', width: 'w-[100%]', height: 'h-[28%]', zIndex: 14, rotate: -2 },
  { label: 'BURGER HOOD · ULHASNAGAR', bottom: '28%', width: 'w-[94%]', height: 'h-[34%]', zIndex: 15, rotate: 0 },
];

export function Preloader() {
  const { lenis, setLoaderFinished } = useApp();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('GOL MAIDAN · OPENS 5:30 PM');

  const rootRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const confettiRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useRef<HTMLDivElement>(null);
  const pathRedRef = useRef<SVGPathElement>(null);
  const pathOrangeRef = useRef<SVGPathElement>(null);
  const pathMaroonRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      setLoaderFinished(true);
    }
  }, [setLoaderFinished]);

  useLayoutEffect(() => {
    if (!visible) return;
    if (lenis) lenis.stop();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (lenis) lenis.start();
          setVisible(false);
          setLoaderFinished(true);
        },
      });

      const redState = { yLeft: 101, yRight: 101, yCenter: 101 };
      const orangeState = { yLeft: 101, yRight: 101, yCenter: 101 };
      const maroonState = { yLeft: 101, yRight: 101, yCenter: 101 };

      gsap.set(layerRefs.current, { y: -700, opacity: 0, scale: 0.8 });
      gsap.set(stackRef.current, { scaleX: 1, scaleY: 1 });
      gsap.set(textRef.current, { opacity: 1, y: 0 });

      const prog = { value: 0 };
      tl.to(
        prog,
        {
          value: 100,
          duration: 1.35,
          ease: 'power1.inOut',
          onUpdate: () => setProgress(Math.floor(prog.value)),
        },
        0
      );

      BURGER_STAGES.forEach((stage, i) => {
        const start = 0.18 * i;
        const impact = start + 0.28;
        tl.call(() => setStatusText(stage.label), [], start + 0.04);
        tl.fromTo(
          layerRefs.current[i],
          { y: -700, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power1.in' },
          start
        );
        tl.fromTo(
          layerRefs.current[i],
          { rotate: stage.rotate + (i % 2 === 0 ? 10 : -10) },
          { rotate: stage.rotate, duration: 0.35, ease: 'back.out(2.4)' },
          impact
        );
        tl.to(stackRef.current, { scaleY: 0.88, scaleX: 1.06, duration: 0.06, ease: 'power2.out' }, impact);
        tl.to(stackRef.current, { scaleY: 1.03, scaleX: 0.98, duration: 0.07, ease: 'power1.inOut' }, impact + 0.06);
        tl.to(stackRef.current, { scaleY: 1, scaleX: 1, duration: 0.1, ease: 'power2.out' }, impact + 0.13);
      });

      const burstAt = 1.25;
      tl.call(
        () => {
          confettiRefs.current.forEach((dot, idx) => {
            if (!dot) return;
            const angle = (idx / CONFETTI.length) * Math.PI * 2;
            const dist = 100 + Math.random() * 80;
            gsap.fromTo(
              dot,
              { x: 0, y: 0, scale: 0, opacity: 1 },
              {
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist - 25,
                scale: 0.6 + Math.random() * 1.2,
                opacity: 0,
                duration: 0.65,
                ease: 'power2.out',
              }
            );
          });
        },
        [],
        burstAt
      );

      tl.to(stackRef.current, { y: -35, scale: 1.08, rotate: 2, duration: 0.3, ease: 'power2.out' }, burstAt + 0.15)
        .to(stackRef.current, { y: 0, scale: 1, rotate: 0, duration: 0.35, ease: 'bounce.out' });
      tl.call(() => setStatusText('READY FOR BURGER HOOD!'), [], burstAt + 0.15);

      const exitAt = burstAt + 0.75;
      tl.to([textRef.current, '.loader-bar'], { y: 40, opacity: 0, duration: 0.28, ease: 'power2.in' }, exitAt - 0.25);
      tl.to(stackRef.current, { y: -800, opacity: 0, scale: 0.9, duration: 0.55, ease: 'power2.in' }, exitAt);

      tl.to(redState, { yLeft: -1, yRight: -1, duration: 0.65, ease: 'power2.inOut' }, exitAt)
        .to(
          redState,
          {
            yCenter: -1,
            duration: 0.85,
            ease: 'power4.inOut',
            onUpdate: () => {
              pathRedRef.current?.setAttribute(
                'd',
                `M -1 -1 L 101 -1 L 101 ${redState.yRight} Q 50 ${redState.yCenter} -1 ${redState.yLeft} Z`
              );
            },
          },
          exitAt
        );

      const orangeAt = exitAt + 0.1;
      tl.to(orangeState, { yLeft: -1, yRight: -1, duration: 0.65, ease: 'power2.inOut' }, orangeAt)
        .to(
          orangeState,
          {
            yCenter: -1,
            duration: 0.85,
            ease: 'power4.inOut',
            onUpdate: () => {
              pathOrangeRef.current?.setAttribute(
                'd',
                `M -1 -1 L 101 -1 L 101 ${orangeState.yRight} Q 50 ${orangeState.yCenter} -1 ${orangeState.yLeft} Z`
              );
            },
          },
          orangeAt
        );

      const maroonAt = exitAt + 0.2;
      tl.to(maroonState, { yLeft: -1, yRight: -1, duration: 0.65, ease: 'power2.inOut' }, maroonAt)
        .to(
          maroonState,
          {
            yCenter: -1,
            duration: 0.85,
            ease: 'power4.inOut',
            onUpdate: () => {
              pathMaroonRef.current?.setAttribute(
                'd',
                `M -1 -1 L 101 -1 L 101 ${maroonState.yRight} Q 50 ${maroonState.yCenter} -1 ${maroonState.yLeft} Z`
              );
            },
          },
          maroonAt
        );
    }, rootRef);

    return () => {
      ctx.revert();
      if (lenis) lenis.start();
    };
  }, [lenis, setLoaderFinished, visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 h-dvh w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ zIndex: 99999 }}
      role="dialog"
      aria-modal="true"
      aria-label="Page loading"
    >
      {/* 3-Layer Curved Curtain Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={pathMaroonRef} fill="#4C0016" d="M -1 -1 L 101 -1 L 101 101 Q 50 101 -1 101 Z" />
        </svg>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={pathOrangeRef} fill="#EF6F2E" d="M -1 -1 L 101 -1 L 101 101 Q 50 101 -1 101 Z" />
        </svg>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={pathRedRef} fill="#F91814" d="M -1 -1 L 101 -1 L 101 101 Q 50 101 -1 101 Z" />
        </svg>
      </div>

      {/* Animated Burger Stack */}
      <div
        ref={stackRef}
        className="relative z-10 w-[56vw] h-[44vw] max-w-[340px] max-h-[280px] flex items-center justify-center"
      >
        {/* Confetti Burst Particles */}
        {CONFETTI.map((c, idx) => (
          <div
            key={c.id}
            ref={(el) => {
              confettiRefs.current[idx] = el;
            }}
            className={`absolute rounded-full ${c.size}`}
            style={{ backgroundColor: c.color, opacity: 0 }}
          />
        ))}

        {/* Bottom Bun */}
        <div
          ref={(el) => {
            layerRefs.current[0] = el;
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[94%] h-[32%] will-change-transform"
          style={{ bottom: '0%', zIndex: 10, opacity: 0 }}
        >
          <svg className="size-full" viewBox="0 0 400 140" fill="none">
            <path
              d="M36 42 H364 C372 95, 326 124, 200 124 C74 124, 28 95, 36 42 Z"
              fill="#FF9D3F"
              stroke="#4C0016"
              strokeWidth="14"
              strokeLinejoin="round"
            />
            <path d="M44 76 C92 108, 308 108, 356 76 C332 108, 270 118, 200 118 C130 118, 68 108, 44 76 Z" fill="#EF6F2E" />
          </svg>
        </div>

        {/* Patty */}
        <div
          ref={(el) => {
            layerRefs.current[1] = el;
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[98%] h-[32%] will-change-transform"
          style={{ bottom: '8%', zIndex: 11, opacity: 0 }}
        >
          <svg className="size-full" viewBox="0 0 420 120" fill="none">
            <rect x="18" y="24" width="384" height="72" rx="36" fill="#662C00" stroke="#4C0016" strokeWidth="14" />
            <rect x="34" y="34" width="352" height="28" rx="14" fill="#8B4000" />
          </svg>
        </div>

        {/* Lettuce */}
        <div
          ref={(el) => {
            layerRefs.current[2] = el;
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[94%] h-[26%] will-change-transform"
          style={{ bottom: '18%', zIndex: 12, opacity: 0 }}
        >
          <svg className="size-full" viewBox="0 0 400 90" fill="none">
            <path
              d="M24 48 Q58 14 96 46 T168 46 T240 46 T312 46 T376 48 Q352 76 312 66 T240 66 T168 66 T96 66 T24 48 Z"
              fill="#60A905"
              stroke="#4C0016"
              strokeWidth="12"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Cheese */}
        <div
          ref={(el) => {
            layerRefs.current[3] = el;
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[90%] h-[28%] will-change-transform"
          style={{ bottom: '24%', zIndex: 13, opacity: 0 }}
        >
          <svg className="size-full" viewBox="0 0 380 100" fill="none">
            <path
              d="M20 26 L360 26 L310 72 L252 46 L192 84 L132 48 L70 74 Z"
              fill="#FFD750"
              stroke="#4C0016"
              strokeWidth="12"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Tomatoes */}
        <div
          ref={(el) => {
            layerRefs.current[4] = el;
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[96%] h-[28%] will-change-transform"
          style={{ bottom: '32%', zIndex: 14, opacity: 0 }}
        >
          <svg className="size-full" viewBox="0 0 400 90" fill="none">
            <ellipse cx="130" cy="48" rx="88" ry="26" fill="#F91814" stroke="#4C0016" strokeWidth="12" />
            <ellipse cx="270" cy="48" rx="88" ry="26" fill="#F91814" stroke="#4C0016" strokeWidth="12" />
          </svg>
        </div>

        {/* Top Bun */}
        <div
          ref={(el) => {
            layerRefs.current[5] = el;
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[94%] h-[38%] will-change-transform"
          style={{ bottom: '38%', zIndex: 15, opacity: 0 }}
        >
          <svg className="size-full" viewBox="0 0 400 180" fill="none">
            <path
              d="M32 146 C32 44, 114 14, 200 14 C286 14, 368 44, 368 146 C368 158, 32 158, 32 146 Z"
              fill="#FF9D3F"
              stroke="#4C0016"
              strokeWidth="14"
              strokeLinejoin="round"
            />
            <ellipse cx="135" cy="64" rx="10" ry="5" transform="rotate(-18 135 64)" fill="#FFFFFF" />
            <ellipse cx="200" cy="48" rx="11" ry="5" fill="#FFFFFF" />
            <ellipse cx="265" cy="68" rx="10" ry="5" transform="rotate(18 265 68)" fill="#FFFFFF" />
            <ellipse cx="165" cy="94" rx="9" ry="4.5" transform="rotate(-10 165 94)" fill="#FFFFFF" />
            <ellipse cx="240" cy="96" rx="9" ry="4.5" transform="rotate(12 240 96)" fill="#FFFFFF" />
          </svg>
        </div>
      </div>

      {/* Status Copy */}
      <div ref={textRef} className="flex absolute bottom-[6vw] max-md:bottom-[18vw] flex-col items-center z-20 w-full px-6">
        <div className="font-mouse-memoirs text60 text-white/95 tracking-wider uppercase text-center min-h-[1.5em]" aria-live="polite">
          {statusText}
        </div>
      </div>

      {/* Mustard Progress Bar */}
      <div
        className="w-full loader-bar absolute bottom-0 left-0 h-[1.8vw] max-md:h-[2.4vw] bg-white/20 overflow-hidden z-20"
        role="progressbar"
        aria-label="Loading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div className="h-full bg-mustard transition-all duration-75" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
