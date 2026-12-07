import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MenuItem } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export type AppRoute = '/' | '/menu' | '/spices' | '/contact' | '/terms' | '/privacy';

export interface CartItem {
  item: MenuItem;
  qty: number;
}

interface AppContextValue {
  route: AppRoute;
  navigate: (to: AppRoute, scrollTargetId?: string) => void;
  isLoaderFinished: boolean;
  setLoaderFinished: (val: boolean) => void;
  isTransitioning: boolean;
  transitionDirection: 'in' | 'out' | 'idle';
  lenis: Lenis | null;
  scrollTarget: string | null;
  setScrollTarget: (id: string | null) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  decrementCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (
    hash === '/menu' ||
    hash === '/spices' ||
    hash === '/contact' ||
    hash === '/terms' ||
    hash === '/privacy'
  ) {
    return hash;
  }
  return '/';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [isLoaderFinished, setLoaderFinished] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState<'in' | 'out' | 'idle'>('idle');
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenisInstance = new Lenis({
      duration: prefersReduced ? 0 : 1.1,
      smoothWheel: !prefersReduced,
    });
    setLenis(lenisInstance);

    lenisInstance.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenisInstance.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenisInstance.destroy();
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (to: AppRoute, targetId?: string) => {
      if (to === route) {
        if (targetId) {
          setScrollTarget(targetId);
        } else if (lenis) {
          lenis.scrollTo(0, { immediate: false });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        window.location.hash = to === '/' ? '#/' : `#${to}`;
        setRoute(to);
        if (targetId) setScrollTarget(targetId);
        window.scrollTo(0, 0);
        return;
      }

      setIsTransitioning(true);
      setTransitionDirection('in');

      window.setTimeout(() => {
        window.location.hash = to === '/' ? '#/' : `#${to}`;
        setRoute(to);
        if (targetId) {
          setScrollTarget(targetId);
        } else {
          if (lenis) {
            lenis.scrollTo(0, { immediate: true });
          } else {
            window.scrollTo(0, 0);
          }
        }
        setTransitionDirection('out');
        window.setTimeout(() => {
          setIsTransitioning(false);
          setTransitionDirection('idle');
          ScrollTrigger.refresh();
        }, 700);
      }, 550);
    },
    [route, lenis]
  );

  const addToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((entry) => entry.item.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { item, qty: 1 }];
    });
  }, []);

  const decrementCart = useCallback((id: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((entry) => entry.item.id === id);
      if (idx < 0) return prev;
      if (prev[idx].qty <= 1) {
        return prev.filter((entry) => entry.item.id !== id);
      }
      const next = [...prev];
      next[idx] = { ...next[idx], qty: next[idx].qty - 1 };
      return next;
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((acc, entry) => acc + entry.qty, 0);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        isLoaderFinished,
        setLoaderFinished,
        isTransitioning,
        transitionDirection,
        lenis,
        scrollTarget,
        setScrollTarget,
        cart,
        addToCart,
        decrementCart,
        removeFromCart,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
