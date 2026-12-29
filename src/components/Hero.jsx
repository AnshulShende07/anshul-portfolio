import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#ff2a2a] dark:bg-[#d61a1a] flex items-center transition-colors duration-500"
    >
      {/* Background visual: full-bleed on desktop */}
      <img
        src="/hero-portrait.jpg"
        alt="Anshul Shende — Java and Full Stack Developer illustration"
        className="hidden md:block absolute inset-0 w-full h-full object-cover object-[72%_center] lg:object-right z-0 select-none"
      />

      {/* Animated diagonal studio light sweep */}
      <div
        aria-hidden="true"
        className="hero-light-beam absolute -top-1/3 left-[18%] w-[32%] h-[180%] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-[1]"
      />

      {/* Subtle left-side scrim for effortless contrast in both Light (white text) and Dark (black text) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#ff2a2a]/72 via-[#ff2a2a]/20 to-transparent dark:from-[#ff2a2a]/75 dark:via-[#ff2a2a]/25 dark:to-transparent z-[2] pointer-events-none"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-28 pb-16 md:py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        {/* Left Copy — White in Light Mode, Bold Black in Dark Mode */}
        <div className="max-w-lg lg:max-w-xl">
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/15 dark:bg-black/10 border border-white/25 dark:border-black/30 backdrop-blur-sm text-xs font-mono uppercase tracking-[0.18em] text-white dark:text-black font-semibold mb-5 reveal is-visible transition-colors duration-300">
            <span className="w-2 h-2 rounded-full bg-white dark:bg-black animate-pulse" />
            {PROFILE.location}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.04] tracking-tight text-white dark:text-black drop-shadow-[0_4px_24px_rgba(0,0,0,0.12)] dark:drop-shadow-none transition-colors duration-300">
            {PROFILE.headlineTop}
            <br />
            {PROFILE.headlineMain}
          </h1>

          <p className="mt-5 text-white/95 dark:text-black/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-md font-medium dark:font-semibold transition-colors duration-300">
            {PROFILE.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-white text-black dark:bg-black dark:text-white font-bold text-sm sm:text-base shadow-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full bg-black/15 border border-white/80 text-white dark:bg-transparent dark:border-black/75 dark:text-black font-bold text-sm sm:text-base backdrop-blur-md hover:bg-white hover:text-[#ff2a2a] dark:hover:bg-black dark:hover:text-white transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Mobile-only unobstructed portrait card */}
        <div className="md:hidden w-full flex justify-center mt-2">
          <div className="w-60 sm:w-68 aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-2 border-white/20 shrink-0">
            <img
              src="/about-portrait.jpg"
              alt="Anshul Shende — Java and Full Stack Developer illustration"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/85 dark:text-black/80 hover:text-white dark:hover:text-black transition-colors animate-bounce"
      >
        <ArrowDown size={24} strokeWidth={2.5} />
      </a>
    </section>
  );
}
