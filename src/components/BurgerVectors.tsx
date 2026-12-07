import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppRoute, useApp } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

interface JellyWaveProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

export function JellyWave({ fill = '#F5E3CD', flip = false, className = '' }: JellyWaveProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const pathEl = pathRef.current;
    const svgEl = svgRef.current;
    if (!pathEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const state = flip
        ? { v: 165, s1c: 235, s1e: 145, s2c: 195, s2e: 163, s3c: 195, s3e: 195 }
        : { v: 135, s1c: 65, s1e: 155, s2c: 105, s2e: 137, s3c: 105, s3e: 105 };

      const getD = () =>
        flip
          ? `M1536,300 H-1 V${300 - state.v} S184.32,${300 - state.s1c} 460.8,${300 - state.s1e} S860.16,${300 - state.s2c} 1121.28,${300 - state.s2e} S1413.12,${300 - state.s3c} 1536,${300 - state.s3e} V300`
          : `M1536,0 H-1 V${state.v} S184.32,${state.s1c} 460.8,${state.s1e} S860.16,${state.s2c} 1121.28,${state.s2e} S1413.12,${state.s3c} 1536,${state.s3e} V0`;

      if (!prefersReduced) {
        const tl = gsap.timeline({ repeat: -1, yoyo: true });
        if (flip) {
          tl.to(state, { v: 145, s1c: 215, s1e: 155, duration: 1, ease: 'sine.inOut', onUpdate: () => pathEl.setAttribute('d', getD()) }, 0)
            .to(state, { s2c: 175, s2e: 140, duration: 2, ease: 'sine.inOut', onUpdate: () => pathEl.setAttribute('d', getD()) }, 0.3)
            .to(state, { s3c: 170, s3e: 200, duration: 1.8, ease: 'sine.inOut', onUpdate: () => pathEl.setAttribute('d', getD()) }, 0.6);
        } else {
          tl.to(state, { v: 155, s1c: 45, s1e: 175, duration: 1, ease: 'sine.inOut', onUpdate: () => pathEl.setAttribute('d', getD()) }, 0)
            .to(state, { s2c: 85, s2e: 160, duration: 2, ease: 'sine.inOut', onUpdate: () => pathEl.setAttribute('d', getD()) }, 0.3)
            .to(state, { s3c: 130, s3e: 80, duration: 1.8, ease: 'sine.inOut', onUpdate: () => pathEl.setAttribute('d', getD()) }, 0.6);
        }

        if (svgEl) {
          gsap.set(svgEl, { transformOrigin: flip ? 'bottom center' : 'top center' });
          const mm = gsap.matchMedia();
          mm.add('(min-width: 768px)', () => {
            gsap.to(svgEl, {
              scaleY: 1.4,
              scrollTrigger: {
                trigger: svgEl,
                start: flip ? 'bottom 80%' : 'top 80%',
                end: flip ? 'top 20%' : 'bottom 20%',
                scrub: 1,
              },
            });
          });
          mm.add('(max-width: 767px)', () => {
            gsap.to(svgEl, {
              scaleY: 1.18,
              scrollTrigger: {
                trigger: svgEl,
                start: flip ? 'bottom 95%' : 'top 90%',
                end: flip ? 'top 15%' : 'bottom 10%',
                scrub: 0.5,
              },
            });
          });
        }
      }
    });

    return () => ctx.revert();
  }, [flip]);

  const initialD = flip
    ? 'M1536,300 H-1 V135 S184.32,235 460.8,145 S860.16,195 1121.28,163 S1413.12,195 1536,195 V300'
    : 'M1536,0 H-1 V135 S184.32,65 460.8,155 S860.16,105 1121.28,137 S1413.12,105 1536,105 V0';

  return (
    <div
      className={`z-99 w-full absolute left-0 right-0 overflow-x-clip pointer-events-none ${
        flip ? 'bottom-[-.5vw] max-md:bottom-0' : 'top-0'
      } ${className}`}
    >
      <svg
        ref={svgRef}
        className="jelly pointer-events-none block w-full max-w-[100vw] h-[300px] max-md:h-auto"
        width="100%"
        viewBox="0 0 1536 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={pathRef} d={initialD} fill={fill} />
      </svg>
    </div>
  );
}

const BLOB_REST =
  'M310.777 0.20434C424.154 2.91791 540.733 50.9739 574.176 159.34C606.479 264.014 533.962 365.999 442.064 425.623C364.995 475.626 270.863 455.893 193.524 406.309C93.8313 342.395 -27.3608 259.503 5.48889 145.729C40.0621 25.9857 186.179 -2.77783 310.777 0.20434Z';

export function OrderBlobButton({
  label = 'Order Now',
  to = '/menu',
  onClick,
}: {
  label?: string;
  to?: AppRoute;
  onClick?: () => void;
}) {
  const { navigate } = useApp();
  const svgRef = useRef<SVGSVGElement>(null);

  const handleEnter = () => {
    if (!svgRef.current) return;
    gsap.to(svgRef.current, {
      scale: 1.07,
      rotate: -2.5,
      duration: 0.35,
      ease: 'back.out(2.4)',
    });
  };

  const handleLeave = () => {
    if (!svgRef.current) return;
    gsap.to(svgRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    } else {
      navigate(to);
    }
  };

  return (
    <a
      href={`#${to}`}
      onClick={handleClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative w-fit mx-auto border-none bg-transparent p-0 block cursor-pointer outline-none select-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        viewBox="-10 -10 602 475"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        aria-hidden="true"
      >
        <path stroke="#ffffff" strokeWidth="12" fill="#F91814" d={BLOB_REST} />
      </svg>
      <span className="relative z-10 text-white font-bold text40 uppercase inline-block px-[4vw] py-[1.5vw] max-md:px-[10vw] max-md:py-[4vw] whitespace-nowrap">
        {label}
      </span>
    </a>
  );
}

/** Illustrated cartoon food vectors matching CRAV's #4C0016 bold-outline style */
export function TomatoIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
      <ellipse cx="120" cy="108" rx="96" ry="72" fill="#F91814" stroke="#4C0016" strokeWidth="12" />
      <ellipse cx="120" cy="100" rx="74" ry="50" fill="#FF4B3E" />
      <ellipse cx="88" cy="84" rx="22" ry="11" transform="rotate(-14 88 84)" fill="#FFFFFF" opacity="0.45" />
      <path d="M120 38 C108 18, 88 26, 98 44 C82 32, 66 44, 84 54 C96 54, 108 48, 120 46 C132 48, 144 54, 156 54 C174 44, 158 32, 142 44 C152 26, 132 18, 120 38 Z" fill="#60A905" stroke="#4C0016" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}

export function CheeseIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 190" fill="none" className={className} aria-hidden="true">
      <path d="M24 132 L134 26 L236 86 L216 154 L46 164 Z" fill="#FFD750" stroke="#4C0016" strokeWidth="12" strokeLinejoin="round" />
      <path d="M24 132 L216 154 L236 86 L134 94 Z" fill="#F4A804" opacity="0.65" />
      <circle cx="102" cy="108" r="14" fill="#F4A804" stroke="#4C0016" strokeWidth="7" />
      <circle cx="164" cy="116" r="11" fill="#F4A804" stroke="#4C0016" strokeWidth="7" />
      <circle cx="138" cy="70" r="8" fill="#FFF2B2" />
    </svg>
  );
}

export function PattyIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 140" fill="none" className={className} aria-hidden="true">
      <rect x="18" y="30" width="224" height="80" rx="38" fill="#662C00" stroke="#4C0016" strokeWidth="12" />
      <rect x="34" y="42" width="192" height="34" rx="17" fill="#8B4000" />
      <path d="M58 58 L82 48 M112 62 L138 50 M168 60 L194 48" stroke="#4C0016" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="90" cy="48" rx="18" ry="5" fill="#FFFFFF" opacity="0.22" />
    </svg>
  );
}

export function LettuceIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 170" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 96 C22 72, 46 42, 76 54 C90 26, 134 24, 152 50 C178 28, 224 44, 218 78 C242 94, 228 134, 194 128 C176 152, 136 150, 120 132 C98 152, 54 146, 48 122 C24 122, 22 104, 36 96 Z"
        fill="#60A905"
        stroke="#4C0016"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path d="M72 90 C104 80, 146 80, 184 92" stroke="#9EE03C" strokeWidth="9" strokeLinecap="round" />
      <path d="M98 62 L124 84 M154 64 L142 84" stroke="#9EE03C" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function DeliveryBadgeVector({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
      <circle cx="110" cy="110" r="88" fill="#F91814" stroke="#4C0016" strokeWidth="12" />
      <circle cx="110" cy="110" r="70" fill="#FFD750" stroke="#4C0016" strokeWidth="8" strokeDasharray="12 10" />
      {/* Mini stylized burger mark */}
      <path d="M68 96 C68 68, 152 68, 152 96 Z" fill="#EF6F2E" stroke="#4C0016" strokeWidth="8" strokeLinejoin="round" />
      <rect x="64" y="98" width="92" height="14" rx="7" fill="#60A905" stroke="#4C0016" strokeWidth="7" />
      <rect x="62" y="112" width="96" height="18" rx="9" fill="#662C00" stroke="#4C0016" strokeWidth="7" />
      <path d="M68 130 C68 148, 152 148, 152 130 Z" fill="#EF6F2E" stroke="#4C0016" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}

export function FriesStickerVector({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
      <rect x="44" y="26" width="22" height="90" rx="6" transform="rotate(-10 44 26)" fill="#FFD750" stroke="#4C0016" strokeWidth="9" />
      <rect x="74" y="16" width="22" height="96" rx="6" fill="#F4A804" stroke="#4C0016" strokeWidth="9" />
      <rect x="104" y="18" width="22" height="96" rx="6" transform="rotate(6 104 18)" fill="#FFD750" stroke="#4C0016" strokeWidth="9" />
      <rect x="130" y="30" width="22" height="86" rx="6" transform="rotate(14 130 30)" fill="#F4A804" stroke="#4C0016" strokeWidth="9" />
      <path d="M36 86 L164 86 L146 196 L54 196 Z" fill="#F91814" stroke="#4C0016" strokeWidth="11" strokeLinejoin="round" />
      <circle cx="100" cy="140" r="24" fill="#FFD750" stroke="#4C0016" strokeWidth="8" />
    </svg>
  );
}

export function BurgerStickerVector({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 190" fill="none" className={className} aria-hidden="true">
      <path d="M36 92 C36 32, 184 32, 184 92 Z" fill="#FF9D3F" stroke="#4C0016" strokeWidth="11" strokeLinejoin="round" />
      <ellipse cx="82" cy="58" rx="6" ry="3" fill="#FFF" />
      <ellipse cx="114" cy="50" rx="6" ry="3" fill="#FFF" />
      <ellipse cx="144" cy="64" rx="6" ry="3" fill="#FFF" />
      <path d="M28 96 Q54 84 80 96 T132 96 T192 96" stroke="#60A905" strokeWidth="14" strokeLinecap="round" />
      <polygon points="36,104 184,104 148,132 108,112 72,130" fill="#FFD750" stroke="#4C0016" strokeWidth="8" strokeLinejoin="round" />
      <rect x="30" y="114" width="160" height="28" rx="14" fill="#662C00" stroke="#4C0016" strokeWidth="10" />
      <path d="M36 142 C36 172, 184 172, 184 142 Z" fill="#EF6F2E" stroke="#4C0016" strokeWidth="11" strokeLinejoin="round" />
    </svg>
  );
}
