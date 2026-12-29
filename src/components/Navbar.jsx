import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

function ThemeToggle({ isDark, onToggle, scrolled, compact = false }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`relative inline-flex items-center rounded-full p-[3px] transition-all duration-300 cursor-pointer border shrink-0 shadow-inner ${
        compact ? 'w-[54px] h-[28px]' : 'w-[62px] h-[32px]'
      } ${
        isDark
          ? 'bg-[#121218] border-white/20 shadow-[0_2px_12px_rgba(0,0,0,0.45)]'
          : scrolled
          ? 'bg-gray-200/90 border-black/10'
          : 'bg-black/25 border-white/35 backdrop-blur-md'
      }`}
    >
      {/* Background track icons */}
      <span
        aria-hidden="true"
        className={`flex items-center justify-between w-full ${compact ? 'px-1' : 'px-1.5'}`}
      >
        <Sun
          size={compact ? 11 : 12}
          className={`transition-opacity duration-300 ${
            isDark ? 'text-white/35 opacity-60' : 'text-amber-500 opacity-0'
          }`}
        />
        <Moon
          size={compact ? 11 : 12}
          className={`transition-opacity duration-300 ${
            isDark ? 'text-indigo-300 opacity-0' : scrolled ? 'text-gray-500 opacity-70' : 'text-white/80 opacity-80'
          }`}
        />
      </span>

      {/* Sliding thumb knob */}
      <span
        className={`absolute top-[3px] left-[3px] rounded-full flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-md ${
          compact ? 'w-[20px] h-[20px]' : 'w-[24px] h-[24px]'
        } ${
          isDark
            ? `${compact ? 'translate-x-[26px]' : 'translate-x-[30px]'} bg-gradient-to-br from-[#27273a] to-[#0e0e16] text-amber-300 ring-1 ring-white/20`
            : 'translate-x-0 bg-white text-amber-500'
        }`}
      >
        {isDark ? (
          <Moon size={compact ? 11 : 13} fill="currentColor" strokeWidth={1.8} />
        ) : (
          <Sun size={compact ? 11 : 13} strokeWidth={2.4} />
        )}
      </span>
    </button>
  );
}

export default function Navbar({ activeSection, isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  // Top-of-page hero uses crisp white letters in Light Mode, bold black letters in Dark Mode
  const topBrandClass = isDark ? 'text-black' : 'text-white';
  const topLinkClass = (isActive) =>
    isDark
      ? isActive
        ? 'text-black font-bold'
        : 'text-black/75 hover:text-black'
      : isActive
      ? 'text-white'
      : 'text-white/85 hover:text-white';

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500 px-0 lg:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto transition-all duration-500 ${
          scrolled
            ? 'nav-glass-blur lg:mt-3 lg:max-w-6xl lg:rounded-full py-2.5 lg:py-2.5'
            : 'bg-transparent max-w-7xl py-5'
        }`}
      >
        <div className="px-5 sm:px-8 lg:px-7 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#home"
            className={`text-xl sm:text-2xl font-black tracking-tight whitespace-nowrap shrink-0 transition-all duration-300 hover:scale-105 ${
              scrolled ? 'text-gray-950 dark:text-white' : topBrandClass
            }`}
          >
            {PROFILE.brandWord}
            <span className={scrolled ? 'text-[#ff2a2a]' : isDark ? 'text-white' : 'text-black'}>
              .
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative text-sm font-semibold whitespace-nowrap transition-all duration-300 py-1 ${
                    scrolled
                      ? isActive
                        ? 'text-gray-950 dark:text-white'
                        : 'text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white'
                      : topLinkClass(isActive)
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] w-full rounded-full transition-transform duration-300 origin-left ${
                      scrolled ? 'bg-[#ff2a2a]' : isDark ? 'bg-black' : 'bg-white'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </div>

          {/* Desktop Designed Sliding Toggle + Hire Me Pill */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} scrolled={scrolled} />

            <a
              href="#contact"
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                scrolled
                  ? 'bg-gray-950/90 text-white hover:bg-[#ff2a2a] shadow-md dark:bg-white dark:text-gray-950 dark:hover:bg-[#ff2a2a] dark:hover:text-white'
                  : isDark
                  ? 'bg-black text-white hover:bg-white hover:text-black shadow-md'
                  : 'bg-white/20 backdrop-blur-md border border-white/35 text-white hover:bg-white hover:text-[#ff2a2a]'
              }`}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Designed Toggle + Hamburger */}
          <div className="lg:hidden flex items-center gap-2.5">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} scrolled={scrolled} compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation drawer menu"
              aria-expanded={mobileOpen}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? 'text-gray-950 hover:bg-black/10 dark:text-white dark:hover:bg-white/10'
                  : isDark
                  ? 'text-black hover:bg-black/10'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Full-Width Red / Dark Drawer */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-[#ff2a2a]/95 dark:bg-[#111116]/95 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300 ${
            mobileOpen
              ? 'max-h-[540px] opacity-100 py-6'
              : 'max-h-0 opacity-0 py-0 pointer-events-none'
          }`}
        >
          <div className="px-6 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-bold text-white border-b border-white/15 hover:pl-2 transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-5 w-full text-center py-3 rounded-full bg-white text-[#ff2a2a] dark:bg-[#ff2a2a] dark:text-white font-extrabold text-sm hover:bg-black hover:text-white transition-colors"
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
