import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context/AppContext';
import { BUSINESS_INFO, MENU_ITEMS, MenuItem } from '../data/business';
import { BurgerStickerVector, FriesStickerVector, OrderBlobButton } from '../components/BurgerVectors';
import { StickerPeel } from '../components/StickerPeel';
import { SplitText } from '../components/SplitText';
import { ScrollFade } from '../components/ScrollFade';

gsap.registerPlugin(ScrollTrigger);

const CHECKERBOARD_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, #F91814 25%, transparent 25%), linear-gradient(-45deg, #F91814 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #F91814 75%), linear-gradient(-45deg, transparent 75%, #F91814 75%)',
  backgroundSize: '28px 28px',
  backgroundPosition: '0 0, 0 14px, 14px -14px, -14px 0',
  backgroundColor: '#FFFFFF',
};

export function MenuPage() {
  const { cart, addToCart, decrementCart, removeFromCart, clearCart, cartCount } = useApp();
  const [filter, setFilter] = useState<'All' | 'Burgers' | 'Bowls & Chicken' | 'Sides'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    filter === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = grid.querySelectorAll('.menu-card');
    if (prefersReduced) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.4)',
        }
      );
    }, grid);
    return () => ctx.revert();
  }, [filter]);

  const handleAdd = (item: MenuItem) => {
    addToCart(item);
    setAddedToast(item.name);
    window.setTimeout(() => {
      setAddedToast((curr) => (curr === item.name ? null : curr));
    }, 1800);
  };

  return (
    <div
      data-nav-dark="true"
      className="min-h-screen w-full bg-[#0b0b0b] text-beige pt-[9vw] max-md:pt-[26vw] pb-[6vw] max-md:pb-[18vw] relative overflow-x-clip"
    >
      {/* Decorative Floating Stickers */}
      <div className="pointer-events-none max-md:hidden absolute top-[10vw] left-[3vw] w-[10vw] z-20">
        <StickerPeel rotate={-14}>
          <FriesStickerVector className="w-full h-auto" />
        </StickerPeel>
      </div>
      <div className="pointer-events-none max-md:hidden absolute top-[11vw] right-[3.5vw] w-[11vw] z-20">
        <StickerPeel rotate={12}>
          <BurgerStickerVector className="w-full h-auto" />
        </StickerPeel>
      </div>

      {/* Header */}
      <header className="px-[2.5vw] max-md:px-[4vw] text-center flex flex-col items-center">
        <p className="text-red font-modak uppercase text60 -rotate-6 max-md:rotate-0 text-stroke-180 leading-[.9]! mb-[1vw]">
          Eat like you mean it
        </p>
        <SplitText
          as="h1"
          className="text-red text-stroke-180-menu heading180 leading-[.82] max-md:text-[14vw] text-center"
          split="words"
          scroll={false}
        >
          {'Burger Hood\nMenu'}
        </SplitText>
        <ScrollFade delay={0.15}>
          <p className="font-mouse-memoirs uppercase text40 mt-[1.5vw] max-md:mt-[4vw] max-w-[54vw] max-md:max-w-full opacity-90">
            {BUSINESS_INFO.shortAddress} · {BUSINESS_INFO.hours}
          </p>
        </ScrollFade>

        {/* Interactive Category Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mt-[2.5vw] max-md:mt-[6vw]"
          role="tablist"
          aria-label="Menu categories"
        >
          {(['All', 'Burgers', 'Bowls & Chicken', 'Sides'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`font-mouse-memoirs uppercase tracking-wide text-[1.45vw] max-md:text-[4.6vw] px-[2vw] py-[0.55vw] max-md:px-[6vw] max-md:py-[2vw] rounded-full border-2 cursor-pointer transition-all duration-200 min-h-[44px] whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-red text-white border-white scale-105'
                    : 'bg-[#151515] text-beige border-white/30 hover:bg-mustard hover:text-black hover:border-mustard'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </header>

      {/* Menu Grid */}
      <section aria-label="Burger Hood menu categories" className="px-[2.5vw] max-md:px-[4vw] mt-[3.5vw] max-md:mt-[7vw]">
        <div
          ref={gridRef}
          className="grid grid-cols-2 max-md:grid-cols-1 gap-[2.5vw] max-md:gap-[6vw]"
        >
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            const qtyInCart = cart.find((c) => c.item.id === item.id)?.qty ?? 0;

            return (
              <article
                key={item.id}
                className="menu-card group relative rounded-[2vw] max-md:rounded-[5vw] border-2 border-white/25 bg-[#151515] text-beige overflow-hidden h-[36vw] max-md:h-[96vw] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Top Card Header (unboxed typographic metadata, zero badge sandwich) */}
                <div className="relative z-20 p-[2vw] max-md:p-[5vw] flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mouse-memoirs uppercase text-[1.1vw] max-md:text-[3.8vw] text-mustard">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.priceLabel}</span>
                    </div>
                    <h2 className="font-modak text-red text-stroke-small text-[2.4vw] max-md:text-[7vw] uppercase leading-[0.95] mt-1">
                      {item.name}
                    </h2>
                    <p className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4vw] text-beige/85 mt-1">
                      {item.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    className="font-mouse-memoirs uppercase text-[1.05vw] max-md:text-[3.6vw] px-3 py-1.5 rounded-full border-2 border-white/35 bg-[#0b0b0b] text-beige hover:bg-mustard hover:text-black hover:border-mustard transition-colors cursor-pointer shrink-0 min-h-[40px]"
                  >
                    {isExpanded ? 'Hide' : 'Details'}
                  </button>
                </div>

                {/* Center Visual */}
                <div className="relative z-10 flex-1 flex items-center justify-center px-[3vw] max-md:px-[6vw] pb-[3.5vw] max-md:pb-[10vw] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name} served at Burger Hood`}
                    className="h-[20vw] max-md:h-[46vw] w-[28vw] max-md:w-[74vw] object-cover rounded-[1.4vw] max-md:rounded-[4vw] border-2 border-white/25 transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Red & White Checkered Diner Skirt */}
                <div
                  style={CHECKERBOARD_STYLE}
                  className="h-[4.2vw] max-md:h-[11vw] w-full border-t-2 border-white/30 relative z-20 flex items-center justify-between px-[2vw] max-md:px-[5vw]"
                >
                  <div className="bg-[#0b0b0b] text-beige border border-white/40 px-3 py-0.5 rounded-full font-mouse-memoirs uppercase text-[1vw] max-md:text-[3.4vw]">
                    {item.tags.join(' · ')}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    aria-label={`Add ${item.name} to list`}
                    className="w-[3.8vw] h-[3.8vw] max-md:w-[12vw] max-md:h-[12vw] -translate-y-[1.4vw] max-md:-translate-y-[3.5vw] rounded-full bg-mustard border-2 border-white text-black font-modak text-[2.2vw] max-md:text-[7vw] leading-none flex items-center justify-center cursor-pointer hover:bg-red hover:text-white hover:rotate-90 transition-all duration-300"
                  >
                    +
                  </button>
                </div>

                {qtyInCart > 0 && (
                  <span className="absolute bottom-[5vw] right-[2vw] max-md:bottom-[14vw] max-md:right-[5vw] z-20 bg-red text-white border-2 border-white rounded-full px-3 py-0.5 font-mouse-memoirs uppercase text-[1vw] max-md:text-[3.6vw]">
                    {qtyInCart} selected
                  </span>
                )}

                {/* Quick Details Overlay */}
                <div
                  className={`absolute inset-x-[1.5vw] bottom-[4.8vw] max-md:inset-x-[3.5vw] max-md:bottom-[12vw] z-30 bg-[#121212] text-beige border-2 border-mustard rounded-[1.2vw] max-md:rounded-[3.5vw] p-[1.4vw] max-md:p-[4vw] transition-all duration-250 ${
                    isExpanded
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 translate-y-3 pointer-events-none md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:pointer-events-auto'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-mouse-memoirs uppercase text-[1.1vw] max-md:text-[3.8vw]">
                    <div>
                      <span className="text-mustard block text-[0.85em]">Category</span>
                      <span>{item.quick.category}</span>
                    </div>
                    <div>
                      <span className="text-mustard block text-[0.85em]">Directory Range</span>
                      <span>{item.quick.pricing}</span>
                    </div>
                    <div>
                      <span className="text-mustard block text-[0.85em]">Photo Source</span>
                      <span>{item.quick.photos}</span>
                    </div>
                    <div>
                      <span className="text-mustard block text-[0.85em]">Store Timing</span>
                      <span>{item.quick.timing}</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-white/20 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mouse-memoirs uppercase text-[1vw] max-md:text-[3.5vw] opacity-85">
                      Confirm exact ₹ price &amp; customization from counter menu board
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="font-mouse-memoirs uppercase text-[1.05vw] max-md:text-[3.8vw] bg-red text-white border border-white rounded-full px-4 py-1 cursor-pointer hover:bg-mustard hover:text-black transition-colors min-h-[36px]"
                    >
                      Save Item
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Honest Menu Verification & Official Listings Notice */}
        <div className="mt-[3.5vw] max-md:mt-[8vw] bg-mustard text-black border-2 border-white/30 rounded-[1.5vw] max-md:rounded-[4vw] p-[2vw] max-md:p-[5vw] flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-[58vw] max-md:max-w-full space-y-1">
            <h2 className="font-modak text-red text-stroke-small text-[2vw] max-md:text-[6.5vw] uppercase">
              Complete Menu &amp; Delivery Link Verification
            </h2>
            <p className="font-mouse-memoirs uppercase text-[1.25vw] max-md:text-[4vw] leading-snug text-black">
              Now featuring verified Burger Hood dish photos (Istanbul Drift, Cheesy Fries, Butter Garlic Chicken, Chicken Hummus N&apos; Nachos, Cheese-Pour Burger &amp; Fried Chicken Platter), plus {BUSINESS_INFO.justdialSummary}. Share a photo of the printed menu board for full dish names, exact ₹ pricing, and Zomato/Swiggy URLs.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={BUSINESS_INFO.links.justdial}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4.2vw] bg-red text-white border-2 border-black rounded-full px-5 py-2 hover:bg-black transition-colors min-h-[44px] flex items-center"
            >
              Justdial Listing
            </a>
            <a
              href={BUSINESS_INFO.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4.2vw] bg-white text-black border-2 border-black rounded-full px-5 py-2 hover:bg-black hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              @burgerhood.unr
            </a>
            <a
              href={BUSINESS_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4.2vw] bg-beige text-black border-2 border-black rounded-full px-5 py-2 hover:bg-black hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Craft Link CTA */}
      <section className="mt-[6vw] max-md:mt-[12vw] px-[2.5vw] text-center flex flex-col items-center gap-[2vw]">
        <p className="font-modak uppercase text-red text-stroke-small text-[2.6vw] max-md:text-[6.5vw]">
          See how each burger stack comes together
        </p>
        <OrderBlobButton label="Craft & Layers" to="/spices" />
      </section>

      {/* Added Item Toast */}
      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[6.5vw] right-[2.5vw] max-md:bottom-[20vw] max-md:right-[4vw] z-900 bg-black text-beige border-2 border-mustard rounded-full px-5 py-2.5 font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4vw]"
        >
          Saved {addedToast} to tray
        </div>
      )}

      {/* Floating Mustard Order Tray Button */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label={`Open order tray with ${cartCount} items`}
        className="fixed bottom-[2vw] right-[2.5vw] max-md:bottom-[4vw] max-md:right-[4vw] z-900 bg-mustard hover:bg-red text-black hover:text-white border-2 border-black rounded-full px-5 py-3 flex items-center gap-3 cursor-pointer transition-all duration-200 hover:scale-105 min-h-[52px]"
      >
        <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M6 8h12l-1 12H7L6 8z" strokeLinejoin="round" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
        </svg>
        <span className="font-mouse-memoirs uppercase text-[1.3vw] max-md:text-[4.4vw]">
          Tray ({cartCount})
        </span>
      </button>

      {/* Order Tray Drawer Modal */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-999 bg-maroon/60 flex justify-end"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Your Burger Hood order tray"
        >
          <div
            className="w-[34vw] max-lg:w-[50vw] max-md:w-full h-full bg-[#121212] text-beige border-l-2 border-white/20 p-[2.5vw] max-md:p-[6vw] flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b-2 border-white/20">
                <h2 className="font-modak text-red text-stroke-small text-[2.4vw] max-md:text-[7.5vw] uppercase">
                  Your Selection
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close order tray"
                  className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4.2vw] px-4 py-1.5 rounded-full border-2 border-white/30 bg-[#1c1c1c] text-beige hover:bg-red hover:text-white cursor-pointer min-h-[40px]"
                >
                  Close
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <p className="font-mouse-memoirs uppercase text-[1.6vw] max-md:text-[5vw]">
                    No items selected yet.
                  </p>
                  <p className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4vw] opacity-75">
                    Tap + on any category preview to save items or open our verified Gol Maidan links below.
                  </p>
                </div>
              ) : (
                <ul className="divide-y-2 divide-white/15 mt-4">
                  {cart.map(({ item, qty }) => (
                    <li key={item.id} className="py-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border-2 border-white/25 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="font-modak text-red text-[1.35vw] max-md:text-[4.8vw] uppercase leading-tight">
                            {item.name}
                          </p>
                          <p className="font-mouse-memoirs uppercase text-[1vw] max-md:text-[3.6vw] opacity-75">
                            {item.priceLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => decrementCart(item.id)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="w-9 h-9 rounded-full border-2 border-white/30 bg-[#1e1e1e] text-beige font-modak text-lg cursor-pointer hover:bg-mustard hover:text-black"
                        >
                          -
                        </button>
                        <span className="font-mouse-memoirs text-xl w-6 text-center tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="w-9 h-9 rounded-full border-2 border-white/30 bg-[#1e1e1e] text-beige font-modak text-lg cursor-pointer hover:bg-mustard hover:text-black"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-1 font-mouse-memoirs uppercase text-xs underline opacity-75 hover:text-red cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-6 border-t-2 border-white/20 space-y-3 mt-6">
              <p className="font-mouse-memoirs uppercase text-[1.1vw] max-md:text-[3.8vw] opacity-85">
                Connect via our verified channels or visit {BUSINESS_INFO.shortAddress} from 5:30 PM. Direct Zomato &amp; Swiggy links can be added once store URLs are verified.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS_INFO.links.justdial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mouse-memoirs uppercase text-center text-[1.2vw] max-md:text-[4vw] bg-red text-white border-2 border-black rounded-full py-2.5 hover:bg-black transition-colors"
                >
                  Justdial Page
                </a>
                <a
                  href={BUSINESS_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mouse-memoirs uppercase text-center text-[1.2vw] max-md:text-[4vw] bg-mustard text-black border-2 border-black rounded-full py-2.5 hover:bg-black hover:text-white transition-colors"
                >
                  @burgerhood.unr
                </a>
                <a
                  href={BUSINESS_INFO.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 font-mouse-memoirs uppercase text-center text-[1.2vw] max-md:text-[4vw] bg-white text-black border-2 border-black rounded-full py-2.5 hover:bg-black hover:text-white transition-colors"
                >
                  Google Maps Directions
                </a>
              </div>

              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full font-mouse-memoirs uppercase text-[1.1vw] max-md:text-[3.8vw] py-2 underline opacity-75 hover:text-red cursor-pointer"
                >
                  Clear Selection
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
