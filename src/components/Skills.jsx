import { useEffect, useRef, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const STACK_CHARS = [
  { char: 'S', cls: 'stack-letter-s', delay: '0ms' },
  { char: 'T', cls: 'stack-letter-t', delay: '100ms' },
  { char: 'A', cls: 'stack-letter-a', delay: '200ms' },
  { char: 'C', cls: 'stack-letter-c', delay: '300ms' },
  { char: 'K', cls: 'stack-letter-k', delay: '400ms' },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [stackActive, setStackActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setStackActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setStackActive(entry.isIntersecting);
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative bg-skills-blueprint py-24 md:py-28 px-6 md:px-12 overflow-hidden text-gray-900 dark:text-white transition-colors duration-500"
    >
      {/* Soft ambient crimson & warm rose glow orbs that blend with red/white/dark theme */}
      <div
        aria-hidden="true"
        className="skills-glow-orb pointer-events-none absolute -top-20 -left-20 w-[26rem] h-[26rem] rounded-full bg-[#ff2a2a]/14 dark:bg-[#ff2a2a]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="skills-glow-orb pointer-events-none absolute -bottom-24 -right-20 w-[28rem] h-[28rem] rounded-full bg-rose-400/20 dark:bg-[#ff2a2a]/16 blur-[120px]"
        style={{ animationDelay: '3.5s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-64 rounded-full bg-orange-200/25 dark:bg-white/[0.03] blur-[100px]"
      />

      {/* Animated oversized "STACK" watermark — pops in from left, top, bottom & right */}
      <div
        aria-hidden="true"
        className={`stack-watermark ${
          stackActive ? 'is-active' : ''
        } pointer-events-none select-none absolute top-6 right-[-1%] text-[15vw] font-black tracking-tighter text-[#ff2a2a]/[0.065] dark:text-[#ff2a2a]/[0.1] leading-none uppercase whitespace-nowrap`}
      >
        {STACK_CHARS.map((item) => (
          <span
            key={item.char}
            className={`stack-letter ${item.cls}`}
            style={{ transitionDelay: item.delay }}
          >
            {item.char}
          </span>
        ))}
      </div>

      {/* Top & bottom delicate transition lines */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff2a2a]/20 dark:via-[#ff2a2a]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff2a2a]/20 dark:via-[#ff2a2a]/35 to-transparent"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal mb-14">
          <span className="inline-flex items-center gap-2 border border-[#ff2a2a]/25 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] backdrop-blur-md shadow-sm rounded-full px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#ff2a2a] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a] animate-pulse" />
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Full-stack capability anchored in Core Java, Spring Boot, RESTful APIs, relational
            databases, and modern web tooling.
          </p>
        </div>

        {/* 2x2 Frosted Glass Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.title}
              className="reveal group relative bg-white/82 dark:bg-white/[0.045] backdrop-blur-xl border border-white dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_14px_40px_rgba(255,42,42,0.06),0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.35)] hover:bg-white dark:hover:bg-white/[0.075] hover:border-[#ff2a2a]/35 dark:hover:border-[#ff2a2a]/55 hover:shadow-[0_20px_50px_rgba(255,42,42,0.13)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Top red accent shimmer bar on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-6 right-6 h-[2.5px] rounded-full bg-gradient-to-r from-transparent via-[#ff2a2a] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Subtle corner blush wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#ff2a2a]/[0.03] group-hover:bg-[#ff2a2a]/[0.1] blur-2xl transition-colors duration-500"
              />

              <div className="relative z-10">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {group.title}
                  </h3>
                  <span className="font-serif italic text-base font-bold text-[#ff2a2a]/40 dark:text-white/25 group-hover:text-[#ff2a2a] transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-5">
                  {group.subtitle}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-semibold text-gray-800 dark:text-gray-200 bg-[#fff5f5] dark:bg-white/[0.06] border border-[#ff2a2a]/12 dark:border-white/10 rounded-full hover:bg-[#ff2a2a] hover:border-[#ff2a2a] hover:text-white hover:-translate-y-0.5 shadow-[0_1px_2px_rgba(255,42,42,0.04)] transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
