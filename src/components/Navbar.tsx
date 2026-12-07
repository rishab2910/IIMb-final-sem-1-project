import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppRoute, useApp } from '../context/AppContext';
import { BUSINESS_INFO } from '../data/business';
import { FlipText } from './FlipText';
import { BrandLogo } from './BrandLogo';

gsap.registerPlugin(ScrollTrigger);

export function Navbar() {
  const { route, navigate, lenis, scrollTarget, setScrollTarget, isLoaderFinished } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navDark, setNavDark] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksListRef = useRef<HTMLDivElement>(null);
  const bar1Ref = useRef<HTMLSpanElement>(null);
  const bar2Ref = useRef<HTMLSpanElement>(null);
  const bar3Ref = useRef<HTMLSpanElement>(null);

  const lastScrollRef = useRef(0);
  const isNavShownRef = useRef(true);
  const drawerTlRef = useRef<gsap.core.Timeline | null>(null);
  const burgerTlRef = useRef<gsap.core.Timeline | null>(null);

  // Light mustard section detection via ScrollTrigger (default is dark/black background)
  useEffect(() => {
    setNavDark(true);
    const triggers: ScrollTrigger[] = [];
    const timer = window.setTimeout(() => {
      const lightEls = document.querySelectorAll('[data-nav-light="true"]');
      lightEls.forEach((el) => {
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 5%',
          end: 'bottom 5%',
          onEnter: () => setNavDark(false),
          onEnterBack: () => setNavDark(false),
          onLeave: () => setNavDark(true),
          onLeaveBack: () => setNavDark(true),
        });
        triggers.push(st);
      });
    }, 80);

    return () => {
      window.clearTimeout(timer);
      triggers.forEach((t) => t.kill());
    };
  }, [route]);

  // Auto-hide header on scroll down, reveal on scroll up
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const onScroll = () => {
      const y = window.scrollY;
      const show = () => {
        if (!isNavShownRef.current) {
          isNavShownRef.current = true;
          gsap.to(navEl, { y: 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
        }
      };
      if (menuOpen || y < 10) {
        show();
        lastScrollRef.current = y;
        return;
      }
      const delta = y - lastScrollRef.current;
      if (delta > 6 && isNavShownRef.current) {
        isNavShownRef.current = false;
        const h = navEl.offsetHeight || 72;
        gsap.to(navEl, { y: -(h + 14), duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
      } else if (delta < -6) {
        show();
      }
      lastScrollRef.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  // Drawer open/close animation
  useEffect(() => {
    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    if (!backdrop || !drawer) return;

    if (!drawerTlRef.current) {
      gsap.set(backdrop, { opacity: 0, pointerEvents: 'none' });
      gsap.set(drawer, { opacity: 0, scale: 0.3, transformOrigin: 'top right' });
      const tl = gsap.timeline({ paused: true, defaults: { overwrite: 'auto' } });
      tl.add(() => {
        gsap.set(backdrop, { pointerEvents: 'auto' });
      }, 0)
        .to(backdrop, { opacity: 1, duration: 0.28, ease: 'power2.out' }, 0)
        .to(drawer, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, 0.08)
        .fromTo(
          () => linksListRef.current?.children || [],
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power3.out' },
          0.14
        );
      tl.eventCallback('onReverseComplete', () => {
        gsap.set(backdrop, { pointerEvents: 'none' });
      });
      drawerTlRef.current = tl;
    }

    if (menuOpen) {
      drawerTlRef.current.play();
      if (lenis) lenis.stop();
    } else {
      drawerTlRef.current.reverse();
      if (lenis) lenis.start();
    }
  }, [menuOpen, lenis]);

  // Hamburger to X animation
  useEffect(() => {
    const b1 = bar1Ref.current;
    const b2 = bar2Ref.current;
    const b3 = bar3Ref.current;
    if (!b1 || !b2 || !b3) return;

    if (!burgerTlRef.current) {
      gsap.set(b1, { top: 0, bottom: 'auto' });
      gsap.set(b2, { opacity: 1, scaleX: 1 });
      gsap.set(b3, { top: 'auto', bottom: 0 });

      const tl = gsap.timeline({ paused: true, defaults: { duration: 0.32, ease: 'power3.inOut' } });
      tl.to(b1, { top: '50%', yPercent: -50, rotation: 45, transformOrigin: '50% 50%' }, 0)
        .to(b3, { top: '50%', bottom: 'auto', yPercent: -50, rotation: -45, transformOrigin: '50% 50%' }, 0)
        .to(b2, { opacity: 0, scaleX: 0, transformOrigin: '50% 50%' }, 0);
      burgerTlRef.current = tl;
    }

    if (menuOpen) {
      burgerTlRef.current.play();
    } else {
      burgerTlRef.current.reverse();
    }
  }, [menuOpen]);

  // Close menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const scrollToSection = (hash: string) => {
    let selector = hash;
    if (hash === '#map') {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      selector = isMobile ? '#map-mobile' : '#map-desktop';
    }
    const targetEl = document.querySelector(selector);
    if (!targetEl) return;
    const offset = (navRef.current?.offsetHeight ?? 64) + 12;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
    if (lenis) {
      lenis.scrollTo(top, { duration: 1.0 });
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Handle cross-route scroll targets
  useEffect(() => {
    if (scrollTarget && route === '/' && isLoaderFinished) {
      const t = window.setTimeout(() => {
        scrollToSection(`#${scrollTarget}`);
        setScrollTarget(null);
      }, 160);
      return () => window.clearTimeout(t);
    }
  }, [scrollTarget, route, isLoaderFinished, setScrollTarget]);

  const handleNavClick = (item: { label: string; to: AppRoute; hash?: string }) => {
    setMenuOpen(false);
    if (item.hash) {
      if (route === '/') {
        scrollToSection(item.hash);
      } else {
        navigate('/', item.hash.replace('#', ''));
      }
    } else {
      navigate(item.to);
    }
  };

  const navItems: { label: string; to: AppRoute; hash?: string }[] = [
    { label: 'Home', to: '/' },
    { label: 'Full Menu', to: '/menu' },
    { label: 'About', to: '/', hash: '#about' },
    { label: 'Craft', to: '/spices' },
    { label: 'Gol Maidan', to: '/', hash: '#map' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <div
        ref={backdropRef}
        onClick={() => setMenuOpen(false)}
        className="fixed inset-0 z-998 bg-maroon/40"
        style={{ opacity: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full z-999 flex items-center justify-between gap-4 px-[2.5vw] max-md:px-[4vw] py-[1vw] max-md:py-[3.5vw]"
        aria-label="Primary navigation"
      >
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            if (route === '/') {
              scrollToSection('#hero');
            } else {
              navigate('/');
            }
          }}
          aria-label="Burger Hood homepage"
          className={`hover:scale-105 transition-all duration-200 inline-flex items-center shrink-0 rounded-xl ${
            navDark ? '' : 'bg-[#0b0b0b]/95 px-2.5 py-1 border border-black/25'
          }`}
        >
          <BrandLogo />
        </a>

        <div className="flex items-center gap-[1vw] max-md:gap-[2.5vw] shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              navigate('/menu');
            }}
            className="font-mouse-memoirs hover:scale-105 transition-transform duration-200 flex items-center justify-center text-[1.3vw] max-md:text-[4vw] uppercase tracking-wide px-[1.6vw] py-[.55vw] max-md:px-[4.5vw] max-md:py-[2vw] rounded-full bg-red text-white border-[.15vw] border-white cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] max-md:min-h-[44px]"
          >
            <FlipText>Menu</FlipText>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((prev) => !prev);
              }}
              className={`hover:scale-105 flex items-center gap-[.6vw] max-md:gap-[2vw] px-[1.4vw] py-[.55vw] max-md:px-[4vw] max-md:py-[2vw] rounded-full cursor-pointer transition-all duration-300 border-[.15vw] max-md:border-[.4vw] whitespace-nowrap shrink-0 min-h-[40px] max-md:min-h-[44px] ${
                menuOpen
                  ? 'bg-red border-red'
                  : navDark
                  ? 'bg-[#141414]/90 border-white/40 hover:border-mustard'
                  : 'bg-beige/95 border-black/30 hover:border-black'
              }`}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="main-menu"
            >
              <span
                className={`font-mouse-memoirs flex items-center justify-center uppercase text-[1.3vw] max-md:text-[4vw] tracking-wide transition-colors duration-200 ${
                  menuOpen ? 'text-beige' : navDark ? 'text-white' : 'text-black'
                }`}
              >
                {menuOpen ? 'Close' : <FlipText>Explore</FlipText>}
              </span>
              <div className="relative shrink-0 w-[1.2vw] h-[1.1vw] max-md:w-[4vw] max-md:h-[3.5vw]" aria-hidden="true">
                <span
                  ref={bar1Ref}
                  className={`${menuOpen ? 'bg-beige' : navDark ? 'bg-white' : 'bg-black'} absolute left-0 top-0 block w-full h-[2px] rounded-full origin-center`}
                />
                <span
                  ref={bar2Ref}
                  className={`${menuOpen ? 'bg-beige' : navDark ? 'bg-white' : 'bg-black'} absolute left-0 top-1/2 block w-[70%] h-[2px] rounded-full origin-center -translate-y-1/2`}
                />
                <span
                  ref={bar3Ref}
                  className={`${menuOpen ? 'bg-beige' : navDark ? 'bg-white' : 'bg-black'} absolute left-0 bottom-0 block w-full h-[2px] rounded-full origin-center`}
                />
              </div>
            </button>

            <div
              ref={drawerRef}
              id="main-menu"
              role="menu"
              className="absolute top-[calc(100%+1vw)] right-0 w-[20vw] min-w-[260px] max-md:w-[90vw] bg-red rounded-[1.2vw] max-md:rounded-[4vw] p-[2vw] max-md:mt-[3vw] max-md:p-[6vw] border-2 border-white/25"
              style={{
                opacity: 0,
                scale: 0.3,
                transformOrigin: 'top right',
                pointerEvents: menuOpen ? 'auto' : 'none',
              }}
            >
              <div ref={linksListRef} className="flex flex-col gap-[.6vw] max-md:gap-[2.5vw]">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    role="menuitem"
                    href={`#${item.to}${item.hash || ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className="font-modak text-[2.2vw] max-md:text-[8vw] text-beige leading-[1.1] uppercase hover:text-mustard hover:scale-105 transition-transform duration-200 inline-block origin-left"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-[1.4vw] max-md:mt-[5vw] pt-[1vw] max-md:pt-[3vw] border-t border-beige/25 space-y-[0.5vw] max-md:space-y-[2vw]">
                <p className="font-mouse-memoirs text-[.95vw] max-md:text-[3.6vw] text-beige/90 uppercase tracking-[.15em]">
                  {BUSINESS_INFO.tagline}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={BUSINESS_INFO.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mouse-memoirs text-[1vw] max-md:text-[3.8vw] uppercase text-mustard hover:underline"
                  >
                    Instagram
                  </a>
                  <span className="text-beige/40" aria-hidden="true">·</span>
                  <a
                    href={BUSINESS_INFO.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mouse-memoirs text-[1vw] max-md:text-[3.8vw] uppercase text-mustard hover:underline"
                  >
                    Google Maps
                  </a>
                  <span className="text-beige/40" aria-hidden="true">·</span>
                  <a
                    href={BUSINESS_INFO.links.justdial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mouse-memoirs text-[1vw] max-md:text-[3.8vw] uppercase text-mustard hover:underline"
                  >
                    Justdial
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
