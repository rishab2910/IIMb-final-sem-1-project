import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useApp } from '../context/AppContext';

export function PageTransition() {
  const { isTransitioning, transitionDirection } = useApp();
  const pathMaroonRef = useRef<SVGPathElement>(null);
  const pathOrangeRef = useRef<SVGPathElement>(null);
  const pathRedRef = useRef<SVGPathElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTransitioning) return;

    const paths = [pathMaroonRef.current, pathOrangeRef.current, pathRedRef.current];
    if (paths.some((p) => !p)) return;

    const states = [
      { yLeft: transitionDirection === 'in' ? 101 : -1, yRight: transitionDirection === 'in' ? 101 : -1, yCenter: transitionDirection === 'in' ? 101 : -1 },
      { yLeft: transitionDirection === 'in' ? 101 : -1, yRight: transitionDirection === 'in' ? 101 : -1, yCenter: transitionDirection === 'in' ? 101 : -1 },
      { yLeft: transitionDirection === 'in' ? 101 : -1, yRight: transitionDirection === 'in' ? 101 : -1, yCenter: transitionDirection === 'in' ? 101 : -1 },
    ];

    const target = transitionDirection === 'in' ? -1 : 101;
    const tl = gsap.timeline();

    states.forEach((st, idx) => {
      const delay = idx * 0.06;
      const p = paths[idx];
      tl.to(
        st,
        {
          yLeft: target,
          yRight: target,
          duration: 0.42,
          ease: 'power2.inOut',
        },
        delay
      ).to(
        st,
        {
          yCenter: target,
          duration: 0.55,
          ease: 'power4.inOut',
          onUpdate: () => {
            p?.setAttribute(
              'd',
              transitionDirection === 'in'
                ? `M -1 101 L 101 101 L 101 ${st.yRight} Q 50 ${st.yCenter} -1 ${st.yLeft} Z`
                : `M -1 -1 L 101 -1 L 101 ${st.yRight} Q 50 ${st.yCenter} -1 ${st.yLeft} Z`
            );
          },
        },
        delay
      );
    });

    if (labelRef.current) {
      tl.to(
        labelRef.current,
        { opacity: transitionDirection === 'in' ? 1 : 0, duration: 0.25 },
        transitionDirection === 'in' ? 0.15 : 0
      );
    }

    return () => {
      tl.kill();
    };
  }, [isTransitioning, transitionDirection]);

  if (!isTransitioning) return null;

  return (
    <div className="fixed inset-0 w-full h-dvh pointer-events-none z-9999 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={pathMaroonRef} fill="#4C0016" d="M -1 101 L 101 101 L 101 101 Q 50 101 -1 101 Z" />
      </svg>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={pathOrangeRef} fill="#EF6F2E" d="M -1 101 L 101 101 L 101 101 Q 50 101 -1 101 Z" />
      </svg>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={pathRedRef} fill="#F91814" d="M -1 101 L 101 101 L 101 101 Q 50 101 -1 101 Z" />
      </svg>
      <div ref={labelRef} className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none" style={{ opacity: 0 }}>
        <span className="font-modak text-[#4C0016] heading180 uppercase">Craving...</span>
      </div>
    </div>
  );
}
