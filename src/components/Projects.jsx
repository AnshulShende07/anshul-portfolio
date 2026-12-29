import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, ExternalLink, X } from 'lucide-react';
import { FEATURED_PROJECTS, SYSTEM_LOGS } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative bg-projects-showcase py-24 md:py-28 px-6 md:px-12 border-t border-gray-100 dark:border-white/5 overflow-hidden transition-colors duration-500"
    >
      {/* Floating ambient gallery glow orbs */}
      <div
        aria-hidden="true"
        className="skills-glow-orb pointer-events-none absolute -top-24 right-[-6%] w-[30rem] h-[30rem] rounded-full bg-[#ff2a2a]/10 dark:bg-[#ff2a2a]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="skills-glow-orb pointer-events-none absolute -bottom-24 left-[-6%] w-[28rem] h-[28rem] rounded-full bg-rose-400/15 dark:bg-indigo-500/14 blur-[120px]"
        style={{ animationDelay: '4s' }}
      />

      {/* Subtle oversized background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-8 right-2 text-[14vw] font-black tracking-tighter text-gray-900/[0.03] dark:text-white/[0.03] leading-none uppercase"
      >
        WORK
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="reveal max-w-2xl mb-14">
          <span className="inline-block border border-gray-300 dark:border-white/15 rounded-full px-5 py-1.5 text-xs sm:text-sm font-bold text-gray-900 dark:text-white bg-white dark:bg-white/[0.06] shadow-sm mb-5">
            Featured Work
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white leading-[1.08] tracking-tight">
            Projects That Define My{' '}
            <span className="relative inline-block">
              Journey
              <svg
                viewBox="0 0 200 18"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full h-3 text-[#ff2a2a]/45"
              >
                <path
                  d="M3 12 C55 3, 145 3, 197 10"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-5 text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed">
            Real full-stack applications spanning Java MVC, Django REST logic, OCR computer vision,
            relational/NoSQL databases, and Docker containerization. Click any card for details.
          </p>
        </div>

        {/* Featured Project Pinned Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project, idx) => (
            <button
              type="button"
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`reveal group text-left rounded-[2rem] p-1.5 bg-white dark:bg-[#15151a] border border-gray-200 dark:border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:border-[#ff2a2a] dark:hover:border-[#ff2a2a] hover:shadow-[0_20px_45px_rgba(255,42,42,0.16)] transition-all duration-300 cursor-pointer ${project.tiltClass}`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              {/* Silver push-pin */}
              <div className="flex justify-center pt-2.5 pb-1">
                <div className="push-pin" />
              </div>

              {/* Inner card */}
              <div className="rounded-[1.6rem] bg-[#f4f4f4] dark:bg-[#1c1c23] group-hover:bg-white dark:group-hover:bg-[#22222b] p-6 min-h-[310px] flex flex-col justify-between transition-colors duration-300">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-black tracking-[0.14em] uppercase text-[#ff2a2a]">
                      {project.category}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-gray-400 group-hover:text-[#ff2a2a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    />
                  </div>

                  <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-gray-400 mb-3">
                    <Calendar size={12} />
                    {project.period}
                  </p>

                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="pt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-white dark:bg-white/[0.06] group-hover:bg-[#f4f4f4] dark:group-hover:bg-white/[0.1] border border-gray-200 dark:border-white/10 text-[11px] font-bold text-gray-800 dark:text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Subsection: Academic Foundation & Highlights */}
        <div className="mt-24">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white whitespace-nowrap">
              Academic Logs &amp; Profile Nodes
            </h3>
            <div className="h-[1px] flex-1 bg-gray-200 dark:bg-white/10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SYSTEM_LOGS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer noopener' : undefined}
                className="group rounded-2xl p-5 bg-white dark:bg-[#15151a] border border-gray-200 dark:border-white/10 hover:border-[#ff2a2a] dark:hover:border-[#ff2a2a] hover:shadow-md transition-all duration-300 flex items-start justify-between gap-3"
              >
                <div>
                  <h4 className="text-sm font-extrabold text-gray-900 dark:text-white group-hover:text-[#ff2a2a] transition-colors">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#f4f4f4] dark:bg-white/[0.08] text-[10px] font-bold text-gray-700 dark:text-gray-200 group-hover:bg-[#ff2a2a] group-hover:text-white transition-colors whitespace-nowrap">
                  {item.pill}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Handwritten Note */}
        <p
          className="mt-16 text-center text-2xl sm:text-3xl font-semibold text-gray-400 dark:text-gray-500 select-none"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          Writing clean, secure &amp; maintainable code...
        </p>
      </div>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-xl bg-white dark:bg-[#15151a] rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-[#ff2a2a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <span className="text-[11px] font-black tracking-[0.16em] uppercase text-[#ff2a2a]">
              {selectedProject.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-white pr-8"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-xs font-mono text-gray-500 dark:text-gray-400">
              {selectedProject.badgeLabel} • {selectedProject.period}
            </p>

            <div className="mt-5 space-y-3">
              {selectedProject.highlights.map((bullet) => (
                <div key={bullet} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#ff2a2a] shrink-0" />
                  <p className="leading-relaxed">{bullet}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#f4f4f4] dark:bg-white/[0.08] border border-gray-200 dark:border-white/10 text-xs font-bold text-gray-800 dark:text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-gray-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-950 text-sm font-bold hover:bg-[#ff2a2a] dark:hover:bg-[#ff2a2a] dark:hover:text-white transition-colors"
              >
                View GitHub
                <ExternalLink size={14} />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/20 text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
