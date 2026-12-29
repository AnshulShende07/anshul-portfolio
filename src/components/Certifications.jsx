import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';

export default function Certifications() {
  const scrollRef = useRef(null);
  const [flippedId, setFlippedId] = useState(null);

  const scrollTrack = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="certifications"
      className="relative bg-white dark:bg-[#0a0a0d] bg-grid-80 py-24 overflow-hidden border-t border-gray-100 dark:border-white/5 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="reveal">
            <span className="inline-block border border-gray-300 dark:border-white/15 rounded-full px-5 py-1.5 text-xs sm:text-sm font-bold text-gray-900 dark:text-white bg-white dark:bg-white/[0.06] shadow-sm mb-5">
              System Badges
            </span>

            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
              <span className="relative inline-block">
                Professional
                <svg
                  viewBox="0 0 220 16"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#ff2a2a]/45"
                >
                  <path
                    d="M3 11 C70 3, 150 3, 217 10"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              Credentials
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll credentials left"
              className="w-12 h-12 rounded-full border border-gray-300 dark:border-white/20 bg-white dark:bg-white/[0.06] text-gray-900 dark:text-white hover:bg-[#ff2a2a] hover:border-[#ff2a2a] hover:text-white transition-all flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll credentials right"
              className="w-12 h-12 rounded-full border border-gray-300 dark:border-white/20 bg-white dark:bg-white/[0.06] text-gray-900 dark:text-white hover:bg-[#ff2a2a] hover:border-[#ff2a2a] hover:text-white transition-all flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Hanging Cards Track with Wavy Dashed Wire */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden md:block absolute top-[22px] left-0 w-full h-8 pointer-events-none z-0"
        >
          <path
            d="M0,20 Q180,4 360,20 T720,20 T1080,20 T1440,20"
            className="stroke-[#cbd5e1] dark:stroke-white/20"
            strokeWidth="2"
            strokeDasharray="6 8"
            fill="none"
          />
        </svg>

        <div
          ref={scrollRef}
          className="relative z-10 flex gap-6 overflow-x-auto px-6 md:px-12 pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-w-7xl mx-auto"
        >
          {CREDENTIALS.map((cred) => {
            const isFlipped = flippedId === cred.id;
            return (
              <div
                key={cred.id}
                onClick={() => setFlippedId(isFlipped ? null : cred.id)}
                className="group perspective-1000 snap-start shrink-0 w-[275px] sm:w-[300px] h-[250px] cursor-pointer"
              >
                <div
                  className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-out group-hover:[transform:rotateY(180deg)] ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                >
                  {/* FRONT */}
                  <div className="absolute inset-0 backface-hidden rounded-[2rem] p-2 bg-white dark:bg-[#15151a] border border-gray-200 dark:border-white/10 shadow-[0_12px_28px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.4)] flex flex-col">
                    <div className="flex justify-center pt-1.5 pb-1">
                      <div className="push-pin" />
                    </div>
                    <div className="flex-1 rounded-[1.5rem] bg-[#f4f4f4] dark:bg-[#1c1c23] p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[10px] font-black tracking-[0.14em] uppercase text-[#ff2a2a]">
                            {cred.category}
                          </span>
                          <span className="font-serif italic font-bold text-base text-gray-400 dark:text-gray-500">
                            {cred.id}
                          </span>
                        </div>
                        <h3 className="text-base font-black text-gray-900 dark:text-white leading-snug">
                          {cred.title}
                        </h3>
                      </div>

                      <div className="pt-3 border-t border-gray-200/80 dark:border-white/10">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          {cred.nodeLabel}
                        </p>
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200 mt-0.5 line-clamp-1">
                          {cred.issuer}
                        </p>
                        <p className="text-[11px] font-mono text-gray-500 dark:text-gray-400 mt-0.5">
                          {cred.date}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[2rem] p-6 bg-gradient-to-br from-gray-900 to-black dark:from-[#1f1214] dark:to-[#0d0d10] border border-gray-800 dark:border-[#ff2a2a]/40 text-white shadow-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[#ff2a2a] mb-3">
                        <ShieldCheck size={18} />
                        <span className="text-[10px] font-mono uppercase tracking-widest">
                          Verified Node
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold leading-snug mb-2">{cred.title}</h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{cred.details}</p>
                    </div>

                    <div className="pt-3 border-t border-white/10">
                      {cred.verifyUrl ? (
                        <a
                          href={cred.verifyUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff2a2a] hover:text-white transition-colors"
                        >
                          {cred.verifyText}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span className="text-xs font-bold text-gray-400">{cred.verifyText}</span>
                      )}
                      <p className="mt-1.5 text-[9px] font-mono text-gray-500 truncate">
                        {cred.sysId}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Cursive Note */}
      <p
        className="mt-8 px-6 text-center text-2xl sm:text-3xl font-semibold text-gray-400 dark:text-gray-500 select-none"
        style={{ fontFamily: 'var(--font-hand)' }}
      >
        Hover or tap a card to flip and verify • {CREDENTIALS.length} verified resume credentials.
      </p>
    </section>
  );
}
