import React from 'react';
import { BUSINESS_INFO } from '../data/business';
import { useApp } from '../context/AppContext';

export function LegalPage({ mode }: { mode: 'terms' | 'privacy' }) {
  const { navigate } = useApp();
  const isTerms = mode === 'terms';

  return (
    <div data-nav-dark="true" className="min-h-screen w-full bg-[#0b0b0b] text-beige pt-[10vw] max-md:pt-[28vw] pb-[7vw] max-md:pb-[16vw] px-[2.5vw] max-md:px-[4vw]">
      <div className="max-w-[70vw] max-md:max-w-full mx-auto bg-[#141414] text-beige border-2 border-white/25 rounded-[2vw] max-md:rounded-[5vw] p-[3.5vw] max-md:p-[6vw] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-white/15 pb-4">
          <h1 className="font-modak text-red text-stroke-small text-[3.4vw] max-md:text-[9vw] uppercase leading-none">
            {isTerms ? 'Terms of Service' : 'Privacy Policy'}
          </h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4vw] bg-mustard text-black border-2 border-white/30 rounded-full px-5 py-1.5 hover:bg-red hover:text-white cursor-pointer transition-colors"
          >
            Back Home
          </button>
        </div>

        {isTerms ? (
          <div className="space-y-4 font-mouse-memoirs uppercase text-[1.35vw] max-md:text-[4.4vw] leading-snug">
            <p>
              Welcome to {BUSINESS_INFO.name} ({BUSINESS_INFO.address}). This website provides store location details, menu previews, and external links to our official social and delivery channels.
            </p>
            <h2 className="font-modak text-red text-[2vw] max-md:text-[6vw] pt-2">
              1. Menu Availability & Counter Rates
            </h2>
            <p>
              Item availability, pricing, and delivery options are governed by our Gol Maidan counter and active verified channels. Visuals shown on this storefront represent Burger Hood menu categories until individual store dish photography and pricing are uploaded.
            </p>
            <h2 className="font-modak text-red text-[2vw] max-md:text-[6vw] pt-2">
              2. External Channel Links
            </h2>
            <p>
              Selecting Instagram, Google Maps, or Justdial opens external platforms maintained by their respective providers under their own terms and service policies.
            </p>
          </div>
        ) : (
          <div className="space-y-4 font-mouse-memoirs uppercase text-[1.35vw] max-md:text-[4.4vw] leading-snug">
            <p>
              {BUSINESS_INFO.name} respects your privacy. This static website does not collect analytics trackers, store user accounts, or retain personal data on remote servers.
            </p>
            <h2 className="font-modak text-red text-[2vw] max-md:text-[6vw] pt-2">
              1. Local Order Tray State
            </h2>
            <p>
              Items added to the Menu Order Tray remain strictly in your current browser session memory until you refresh or clear your tray.
            </p>
            <h2 className="font-modak text-red text-[2vw] max-md:text-[6vw] pt-2">
              2. Contact Form Entries
            </h2>
            <p>
              Information typed into the Contact page stays local in your browser session and prompts you to connect via Instagram (@burgerhood.unr) or in person at {BUSINESS_INFO.shortAddress}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
