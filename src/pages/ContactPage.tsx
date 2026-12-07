import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { BUSINESS_INFO } from '../data/business';
import { BurgerStickerVector, DeliveryBadgeVector, FriesStickerVector } from '../components/BurgerVectors';
import { StickerPeel } from '../components/StickerPeel';
import { SplitText } from '../components/SplitText';
import { ScrollFade } from '../components/ScrollFade';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const shakeForm = () => {
    if (!formRef.current) return;
    gsap.fromTo(
      formRef.current,
      { x: -10 },
      { x: 0, duration: 0.45, ease: 'elastic.out(1, 0.3)', clearProps: 'x' }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, phone or email, and message.');
      shakeForm();
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div
      data-nav-dark="true"
      className="min-h-screen w-full bg-red text-beige pt-[9vw] max-md:pt-[26vw] pb-[7vw] max-md:pb-[16vw] px-[2.5vw] max-md:px-[4vw] relative overflow-x-clip"
    >
      {/* Floating Perimeter Stickers */}
      <div className="pointer-events-none max-md:hidden absolute top-[9vw] left-[3vw] w-[9vw] z-10">
        <StickerPeel rotate={-15}>
          <FriesStickerVector className="w-full h-auto" />
        </StickerPeel>
      </div>
      <div className="pointer-events-none max-md:hidden absolute top-[10vw] right-[3.5vw] w-[10vw] z-10">
        <StickerPeel rotate={12}>
          <BurgerStickerVector className="w-full h-auto" />
        </StickerPeel>
      </div>
      <div className="pointer-events-none max-md:hidden absolute bottom-[4vw] left-[3vw] w-[9.5vw] z-10">
        <StickerPeel rotate={16}>
          <DeliveryBadgeVector className="w-full h-auto" />
        </StickerPeel>
      </div>

      {/* Headline Block */}
      <div className="relative z-20 text-center flex flex-col items-center mb-[4vw] max-md:mb-[8vw]">
        <p className="font-modak uppercase text-mustard -rotate-6 max-md:rotate-0 text60 leading-[.9]! mb-2">
          Say Hello
        </p>
        <SplitText
          as="h1"
          className="font-mouse-memoirs uppercase text-beige heading180 leading-[.84] max-md:text-[14vw]"
          split="words"
          scroll={false}
        >
          {'GOT A CRAVING?\nLET\'S TALK'}
        </SplitText>
      </div>

      {/* Main Content Split */}
      <div className="relative z-20 max-w-[86vw] max-md:max-w-full mx-auto grid grid-cols-12 max-md:grid-cols-1 gap-[3.5vw] max-md:gap-[8vw] items-start">
        {/* Verified Location & Socials Card */}
        <ScrollFade className="col-span-5 max-md:col-span-1 bg-beige text-black border-2 border-black rounded-[1.8vw] max-md:rounded-[5vw] p-[2.4vw] max-md:p-[6vw] space-y-5">
          <div>
            <span className="font-mouse-memoirs uppercase text-[1.1vw] max-md:text-[3.8vw] bg-mustard border border-black rounded-full px-3.5 py-0.5 inline-block">
              Gol Maidan Counter
            </span>
            <h2 className="font-modak text-red text-stroke-small text-[2.4vw] max-md:text-[7.5vw] uppercase mt-2 leading-none">
              Visit Burger Hood
            </h2>
          </div>

          <div className="space-y-3 font-mouse-memoirs uppercase text-[1.35vw] max-md:text-[4.4vw] leading-snug">
            <div>
              <span className="text-red block text-[0.85em]">Address</span>
              <p>{BUSINESS_INFO.address}</p>
            </div>
            <div>
              <span className="text-red block text-[0.85em]">Hours</span>
              <p>{BUSINESS_INFO.hours}</p>
            </div>
            <div>
              <span className="text-red block text-[0.85em]">Community Rating</span>
              <p>{BUSINESS_INFO.justdialSummary}</p>
            </div>
          </div>

          <div className="pt-2 border-t-2 border-black/15 flex flex-wrap gap-2.5">
            <a
              href={BUSINESS_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[4vw] bg-red text-white border-2 border-black rounded-full px-4 py-2 hover:bg-black transition-colors min-h-[44px] flex items-center"
            >
              Google Maps
            </a>
            <a
              href={BUSINESS_INFO.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[4vw] bg-mustard text-black border-2 border-black rounded-full px-4 py-2 hover:bg-black hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              @burgerhood.unr
            </a>
            <a
              href={BUSINESS_INFO.links.justdial}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mouse-memoirs uppercase text-[1.15vw] max-md:text-[4vw] bg-white text-black border-2 border-black rounded-full px-4 py-2 hover:bg-red hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              Justdial Listing
            </a>
          </div>
        </ScrollFade>

        {/* Bold Uppercase Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="col-span-7 max-md:col-span-1 bg-maroon/35 border-2 border-beige/30 rounded-[1.8vw] max-md:rounded-[5vw] p-[2.6vw] max-md:p-[6vw] space-y-6"
        >
          <div className="space-y-2">
            <label
              htmlFor="bh-name"
              className="block font-mouse-memoirs uppercase text-[1.3vw] max-md:text-[4.2vw] text-mustard tracking-wider"
            >
              Your Name
            </label>
            <input
              id="bh-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ENTER YOUR NAME"
              className="w-full bg-transparent border-b-2 border-beige/60 focus:border-mustard py-3 font-mouse-memoirs uppercase text-[1.6vw] max-md:text-[4.8vw] text-white placeholder:text-beige/45 outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="bh-contact"
              className="block font-mouse-memoirs uppercase text-[1.3vw] max-md:text-[4.2vw] text-mustard tracking-wider"
            >
              Phone or Email
            </label>
            <input
              id="bh-contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="PHONE NUMBER OR EMAIL"
              className="w-full bg-transparent border-b-2 border-beige/60 focus:border-mustard py-3 font-mouse-memoirs uppercase text-[1.6vw] max-md:text-[4.8vw] text-white placeholder:text-beige/45 outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="bh-msg"
              className="block font-mouse-memoirs uppercase text-[1.3vw] max-md:text-[4.2vw] text-mustard tracking-wider"
            >
              Message / Party Inquiry
            </label>
            <textarea
              id="bh-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="TELL US WHAT YOU ARE CRAVING OR PARTY ORDER DETAILS"
              className="w-full bg-transparent border-b-2 border-beige/60 focus:border-mustard py-3 font-mouse-memoirs uppercase text-[1.6vw] max-md:text-[4.8vw] text-white placeholder:text-beige/45 outline-none transition-colors resize-none"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="font-mouse-memoirs uppercase text-[1.2vw] max-md:text-[4vw] bg-mustard text-black border border-black rounded-xl px-4 py-2">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="font-mouse-memoirs uppercase text-[1.05vw] max-md:text-[3.6vw] text-beige/80">
              For fast replies, message @burgerhood.unr on Instagram or drop by Gol Maidan.
            </p>
            <button
              type="submit"
              className="font-modak uppercase text-[1.8vw] max-md:text-[5.5vw] bg-mustard text-black border-2 border-black rounded-full px-8 py-2.5 cursor-pointer hover:bg-beige hover:scale-105 transition-all min-h-[48px]"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>

      {/* Confirmation Modal */}
      {submitted && (
        <div
          className="fixed inset-0 z-999 bg-maroon/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Message note ready"
          onClick={resetForm}
        >
          <div
            className="max-w-lg w-full bg-beige text-black border-2 border-black rounded-[2vw] max-md:rounded-[5vw] p-8 space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-modak text-red text-stroke-small text-4xl uppercase">
              Note Ready!
            </p>
            <p className="font-mouse-memoirs uppercase text-xl leading-snug">
              Thanks, {name}. Because this static storefront has no automated email relay, please send your inquiry directly to @burgerhood.unr on Instagram or visit us opposite Madhuban Hotel after 5:30 PM.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={BUSINESS_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mouse-memoirs uppercase text-lg bg-red text-white border-2 border-black rounded-full px-6 py-2 hover:bg-black transition-colors"
              >
                Message on Instagram
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="font-mouse-memoirs uppercase text-lg bg-mustard text-black border-2 border-black rounded-full px-6 py-2 hover:bg-white cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
