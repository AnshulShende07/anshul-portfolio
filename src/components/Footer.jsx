import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const FOOTER_LETTERS = PROFILE.firstName.toLowerCase().split('');

export default function Footer() {
  const wordmarkRef = useRef(null);
  const [animKey, setAnimKey] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            setAnimKey((k) => k + 1);
          } else {
            setInView(false);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replayAnimation = () => {
    setAnimKey((k) => k + 1);
  };

  return (
    <footer className="bg-[#111111] text-[#d4d4d4] font-mono px-6 md:px-12 pt-14 pb-10 min-h-[50vh] flex flex-col justify-between overflow-hidden">
      {/* Top 3-Column Metadata */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm leading-relaxed">
        <div>
          <p>Java Developer • Spring Boot</p>
          <p>RESTful APIs • Spring Security</p>
          <p>MySQL • React.js • Docker</p>
        </div>
        <div className="sm:text-center">
          <p>MCA Graduate • 2025</p>
          <a href="#projects" className="underline underline-offset-4 hover:text-white transition-colors">
            View Work
          </a>
        </div>
        <div className="sm:text-right">
          <p>{PROFILE.location}</p>
          <p>Available 2026</p>
        </div>
      </div>

      {/* Massive Center Wordmark: falling red dot -> "anshul." */}
      <div
        ref={wordmarkRef}
        onClick={replayAnimation}
        title="Click to replay animation"
        className="relative my-12 sm:my-16 text-center select-none cursor-pointer flex items-center justify-center min-h-[20vw] sm:min-h-[17vw] md:min-h-[14vw]"
      >
        {inView && (
          <div key={animKey} className="relative inline-flex items-baseline justify-center">
            {/* Falling red dot that triggers the wordmark reveal */}
            <span
              aria-hidden="true"
              className="footer-drop-dot absolute left-1/2 bottom-[14%] w-6 h-6 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-[#ff2a2a] shadow-[0_0_28px_rgba(255,42,42,0.9)] z-20 pointer-events-none"
            />
            {/* Expanding ripple shockwave at dot impact */}
            <span
              aria-hidden="true"
              className="footer-ripple absolute left-1/2 bottom-[14%] w-6 h-6 sm:w-9 sm:h-9 rounded-full border-2 border-[#ff2a2a] opacity-0 z-10 pointer-events-none"
            />

            {/* "anshul" letters emerge right after the dot impacts */}
            <p className="font-sans font-bold lowercase tracking-tighter leading-[0.88] text-[#f4f4f4] text-[22vw] sm:text-[18vw] md:text-[15vw] inline-flex items-baseline overflow-hidden pb-2">
              {FOOTER_LETTERS.map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="footer-letter"
                  style={{ animationDelay: `${0.72 + idx * 0.08}s` }}
                >
                  {char}
                </span>
              ))}
              <span
                className="footer-period-pop text-[#ff2a2a]"
                style={{ animationDelay: `${0.72 + FOOTER_LETTERS.length * 0.08 + 0.06}s` }}
              >
                .
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Bottom 3-Column Bar */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm items-end">
        <div className="space-y-1">
          <a href="#contact" className="underline underline-offset-4 hover:text-white transition-colors inline-block">
            Contact
          </a>
          <p className="text-[#a3a3a3]">
            © 2026 {PROFILE.fullName} | Built with React
          </p>
        </div>
        <div className="sm:text-center">
          <a
            href={PROFILE.emailHref}
            className="underline underline-offset-4 hover:text-white transition-colors break-all"
          >
            {PROFILE.email}
          </a>
        </div>
        <div className="sm:text-right flex sm:justify-end gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4 hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4 hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
