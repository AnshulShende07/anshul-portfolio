import { useEffect, useRef, useState } from 'react';
import { EXPERTISE_CARDS } from '../data/portfolioData';

const CARD_LAYOUT = [
  { position: 'lg:top-[10px] lg:right-[4%]', rotate: 'lg:rotate-6' },
  { position: 'lg:top-[440px] lg:left-[4%]', rotate: 'lg:-rotate-6' },
  { position: 'lg:top-[720px] lg:right-[6%]', rotate: 'lg:rotate-3' },
  { position: 'lg:top-[1010px] lg:left-[8%]', rotate: 'lg:-rotate-3' },
];

export default function Expertise() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh * 0.2;
      const raw = (vh * 0.72 - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active card index based on scroll progress
  const activeIndex =
    progress < 0.08 ? -1 : Math.min(3, Math.floor((progress - 0.05) * 4.6));

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative bg-white dark:bg-[#0a0a0d] bg-grid-80 pt-24 pb-28 md:pb-36 px-6 md:px-12 overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto relative lg:min-h-[1380px]">
        {/* Intro Block */}
        <div className="relative z-10 lg:absolute lg:top-8 lg:left-0 lg:w-[430px] mb-14 lg:mb-0">
          <span className="inline-block border border-gray-300 dark:border-white/15 rounded-full px-5 py-1.5 text-xs sm:text-sm font-bold text-gray-900 dark:text-white bg-white dark:bg-white/[0.06] shadow-sm mb-6">
            My Expertise
          </span>

          <h2 className="relative text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-gray-900 dark:text-white leading-[1.08] tracking-tight">
            Building Scalable Backend &amp; Full-Stack Solutions
          </h2>

          <p className="relative mt-6 text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed max-w-md">
            Combining Core Java, Spring Boot, RESTful APIs, and modern frontend tooling to deliver
            reliable and maintainable digital products.
          </p>

          {/* Small hand-drawn curved arrow cleanly below subtitle */}
          <svg
            viewBox="0 0 80 60"
            fill="none"
            aria-hidden="true"
            className="hidden lg:block mt-5 ml-14 w-14 h-11 text-gray-900 dark:text-gray-300"
          >
            <path
              d="M14 6 C30 16, 40 28, 38 46"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M28 40 L38 49 L47 39"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Scroll-Linked Winding SVG Path (Desktop only) */}
        <svg
          viewBox="0 0 1000 1320"
          fill="none"
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <defs>
            <mask id="expertise-path-mask">
              <path
                d="M 650,150 C 440,260 280,350 320,540 C 360,720 710,670 690,880 C 670,1080 420,1060 340,1220"
                stroke="white"
                strokeWidth="12"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray={`${Math.max(2, progress * 115)} 100`}
              />
            </mask>
          </defs>
          {/* Base light gray dashed path */}
          <path
            d="M 650,150 C 440,260 280,350 320,540 C 360,720 710,670 690,880 C 670,1080 420,1060 340,1220"
            className="stroke-[#cbd5e1] dark:stroke-white/15"
            strokeWidth="3"
            strokeDasharray="8 10"
            strokeLinecap="round"
          />
          {/* Revealed dashed path on scroll */}
          <path
            d="M 650,150 C 440,260 280,350 320,540 C 360,720 710,670 690,880 C 670,1080 420,1060 340,1220"
            className="stroke-[#111827] dark:stroke-white"
            strokeWidth="3.5"
            strokeDasharray="8 10"
            strokeLinecap="round"
            mask="url(#expertise-path-mask)"
          />
        </svg>

        {/* 4 Pinned Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:block">
          {EXPERTISE_CARDS.map((card, idx) => {
            const isActive = idx === activeIndex || (activeIndex === -1 && idx === 0);
            const layout = CARD_LAYOUT[idx] || { position: '', rotate: '' };
            return (
              <div
                key={card.number}
                className={`relative lg:absolute z-10 w-full max-w-[340px] mx-auto md:max-w-none lg:max-w-[340px] lg:w-[320px] xl:w-[340px] rounded-[2rem] p-2 border transition-all duration-500 hover:scale-[1.02] ${
                  layout.position
                } ${layout.rotate} ${
                  isActive
                    ? 'bg-[#ff2a2a] border-red-400 shadow-[0_20px_50px_rgba(255,42,42,0.38)]'
                    : 'bg-white dark:bg-[#15151a] border-gray-200 dark:border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)] hover:border-red-300 dark:hover:border-[#ff2a2a]/60'
                }`}
              >
                {/* Push-pin rivet */}
                <div className="flex justify-center pt-2">
                  <div className="push-pin" />
                </div>

                {/* Inner card */}
                <div
                  className={`rounded-[1.5rem] mt-4 p-7 transition-colors duration-500 ${
                    isActive
                      ? 'bg-red-700/50 text-white'
                      : 'bg-[#f4f4f4] dark:bg-[#1c1c23] text-gray-900 dark:text-white'
                  }`}
                >
                  <span
                    className={`font-serif italic font-bold text-xl block mb-3 ${
                      isActive ? 'text-red-100' : 'text-gray-400 dark:text-gray-500'
                    }`}
                  >
                    {card.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight mb-3">
                    {card.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed font-medium ${
                      isActive ? 'text-red-50' : 'text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Handwritten Note */}
        <p
          className="mt-14 lg:mt-0 lg:absolute lg:top-[1220px] lg:left-[56%] lg:rotate-6 text-center text-3xl sm:text-4xl font-semibold text-gray-400 dark:text-gray-500 select-none"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          Turning logic into reliable software!
        </p>
      </div>
    </section>
  );
}
