import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const LETTERS = PROFILE.brandWord.split('');

export default function Preloader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 1650);
    const t2 = setTimeout(() => setDone(true), 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#ff2a2a] overflow-hidden ${
        exiting ? 'preloader-exit pointer-events-none' : ''
      }`}
    >
      {/* Subtle diagonal soft sheen across preloader */}
      <div className="hero-light-beam absolute -top-1/2 left-1/4 w-[35%] h-[200%] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

      <div className="relative z-10 text-center select-none px-6">
        <div className="relative inline-flex items-baseline justify-center overflow-hidden pb-2 pt-8">
          {LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="preloader-letter text-6xl sm:text-8xl md:text-9xl font-black tracking-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.16)]"
              style={{ animationDelay: `${idx * 75}ms` }}
            >
              {char}
            </span>
          ))}

          {/* Bouncing dot with radial shockwave */}
          <span className="relative inline-block ml-0.5">
            <span className="preloader-ring absolute left-1/2 top-1/2 w-8 h-8 rounded-full border-2 border-white/80 pointer-events-none" />
            <span className="preloader-dot text-6xl sm:text-8xl md:text-9xl font-black text-black leading-none">
              .
            </span>
          </span>
        </div>

        {/* Sleek animated reveal bar */}
        <div className="mx-auto mt-3 h-[3px] w-44 sm:w-56 rounded-full bg-black/20 overflow-hidden">
          <div className="preloader-progress h-full w-full bg-white rounded-full" />
        </div>

        <p
          className="preloader-letter mt-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.32em] text-white/90"
          style={{ animationDelay: '780ms' }}
        >
          Java &amp; Full Stack Developer
        </p>
      </div>
    </div>
  );
}
