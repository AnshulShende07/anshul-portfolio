import { PROFILE } from '../data/portfolioData';

function JavaSymbol({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {/* Rising Java steam wisps */}
      <path d="M27 7c-3 5 4 7 0 13" />
      <path d="M35 5c3 5-4 8 0 15" />
      {/* Cup body */}
      <path
        d="M16 25h26v12c0 7.2-5.8 13-13 13s-13-5.8-13-13V25Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      {/* Handle */}
      <path d="M42 29h4a5.5 5.5 0 0 1 0 11h-5" />
      {/* Saucer */}
      <ellipse cx="29" cy="54" rx="18" ry="3.5" fill="currentColor" fillOpacity="0.85" />
    </svg>
  );
}

function TechBadgeJava() {
  return (
    <div
      className="reveal-zoom w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-black/15 border border-black/15 flex flex-col items-center justify-center gap-1 hover:scale-110 transition-transform duration-300"
      title="Core Java & Advanced Java"
    >
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M18 10c2 3-2 5 0 8" strokeLinecap="round" />
        <path d="M25 8c2 3-2 5 0 8" strokeLinecap="round" />
        <path d="M11 22h21v7a10.5 10.5 0 0 1-21 0v-7Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M32 24h3a4 4 0 0 1 0 8h-4" strokeLinecap="round" />
        <path d="M9 40h26" strokeLinecap="round" />
      </svg>
      <span className="text-[10px] font-black uppercase tracking-wider text-black">Java</span>
    </div>
  );
}

function TechBadgeSpring() {
  return (
    <div
      className="reveal-zoom w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-black/15 border border-black/15 flex flex-col items-center justify-center gap-1 hover:scale-110 transition-transform duration-300"
      style={{ transitionDelay: '150ms' }}
      title="Spring Boot & Spring Security"
    >
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path
          d="M36 10C22 10 11 19 11 33c0 2 .3 4 .9 5.5C26 39 38 30 38 15c0-2-.5-3.6-2-5Z"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <path d="M12 37c6-8 14-14 23-20" strokeLinecap="round" />
      </svg>
      <span className="text-[10px] font-black uppercase tracking-wider text-black">Spring</span>
    </div>
  );
}

function TechBadgeReact() {
  return (
    <div
      className="reveal-zoom w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-black/15 border border-black/15 flex flex-col items-center justify-center gap-1 hover:scale-110 transition-transform duration-300"
      style={{ transitionDelay: '300ms' }}
      title="React.js Frontend"
    >
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="24" cy="24" r="3.2" fill="currentColor" />
        <ellipse cx="24" cy="24" rx="18" ry="7" />
        <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
      </svg>
      <span className="text-[10px] font-black uppercase tracking-wider text-black">React</span>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#ff2a2a] dark:bg-[#d11919] pt-0 pb-36 md:pb-44 px-6 md:px-12 overflow-hidden transition-colors duration-500"
    >
      {/* Decorative Java Symbols */}
      <JavaSymbol className="w-16 h-16 md:w-24 md:h-24 text-black opacity-30 absolute top-16 right-8 md:right-20 animate-pulse pointer-events-none" />
      <JavaSymbol
        className="w-14 h-14 md:w-20 md:h-20 text-black opacity-30 absolute bottom-28 left-8 md:left-24 animate-pulse pointer-events-none"
        style={{ animationDelay: '1s' }}
      />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-14 lg:gap-20 items-center md:items-start">
        {/* Left: Hanging Lanyard ID Badge (clip & slot locked dead-center) */}
        <div className="w-full md:w-[320px] lg:w-[350px] flex flex-col items-center shrink-0">
          <div className="lanyard-sway flex flex-col items-center">
            {/* Black strap */}
            <div className="w-3.5 h-32 md:h-40 bg-gray-950 shadow-md mx-auto" />
            {/* Pivoting clip + badge locked together so clip stays strictly centered on slot */}
            <div className="animate-drop-bounce relative origin-[50%_14px] flex flex-col items-center -mt-2">
              {/* Metallic clasp */}
              <div className="w-7 h-11 rounded-md bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 border border-gray-500/40 shadow-inner flex items-center justify-center z-20 mx-auto">
                <div className="w-3 h-6 rounded-sm bg-gray-900/25 border border-gray-500/30" />
              </div>
              {/* Badge Holder */}
              <div className="relative -mt-4 w-[250px] sm:w-[275px] bg-gray-950 rounded-2xl p-3 pt-4 shadow-[0_24px_50px_rgba(0,0,0,0.42)]">
                {/* Centered top slot cutout */}
                <div className="w-12 h-2.5 rounded-full bg-[#ff2a2a] dark:bg-[#d11919] mx-auto mb-2.5 opacity-95 transition-colors duration-500" />
                {/* Portrait */}
                <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#ff2a2a]">
                  <img
                    src="/about-portrait.jpg"
                    alt={`${PROFILE.fullName} ID badge portrait`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Mini footer tag on card */}
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/75">
                  <span>{PROFILE.firstName} {PROFILE.lastName}</span>
                  <span className="text-[#ff2a2a] font-bold">MCA ’25</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Intro Bio & Tech Emblems */}
        <div className="flex-1 pt-2 md:pt-24 lg:pt-28 text-left">
          <h2 className="reveal-left text-4xl sm:text-5xl md:text-6xl font-black text-black tracking-tight mb-5">
            Hello!
          </h2>

          <p
            className="reveal-left text-lg sm:text-xl md:text-2xl font-bold text-red-50 dark:text-black leading-relaxed max-w-xl transition-colors duration-300"
            style={{ transitionDelay: '100ms' }}
          >
            Hi, my name is{' '}
            <span className="text-black dark:text-white font-black uppercase tracking-tight transition-colors duration-300">
              {PROFILE.fullName}
            </span>
            , {PROFILE.aboutParagraph}
          </p>

          <p
            className="reveal-left mt-5 text-sm sm:text-base font-medium dark:font-semibold text-white/90 dark:text-black/80 max-w-xl leading-relaxed transition-colors duration-300"
            style={{ transitionDelay: '180ms' }}
          >
            Certified Java Full Stack Developer, familiar with Agile/Scrum and SDLC, and eager to
            contribute to a collaborative engineering team building reliable backend services and
            modern full-stack products.
          </p>

          {/* 3 Key Tech Logos */}
          <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            <TechBadgeJava />
            <TechBadgeSpring />
            <TechBadgeReact />
          </div>
        </div>
      </div>

      {/* Organic Wave Divider into #expertise (white in light mode, obsidian in dark mode) */}
      <div className="absolute bottom-0 left-0 w-full leading-none overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-20 md:h-24 fill-white dark:fill-[#0a0a0d] block transition-colors duration-500"
        >
          <path d="M0,48 C240,120 480,0 760,56 C1040,112 1260,18 1440,60 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
