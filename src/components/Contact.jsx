import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const TOPICS = [
  'Job Opportunity',
  'Backend / Spring Boot',
  'Full-Stack Project',
  'Say Hello',
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [copiedField, setCopiedField] = useState(null);
  const [topic, setTopic] = useState('Job Opportunity');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: false,
  });

  useEffect(() => {
    let rafId = null;

    const updateParallax = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      const travel =
        progress <= 0.62
          ? (progress / 0.62) * 190 - 20
          : 170 - ((progress - 0.62) / 0.38) * 120;
      setParallaxY(travel);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const copyValue = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.firstName.trim()) next.firstName = 'Please enter your first name';
    if (!form.lastName.trim()) next.lastName = 'Please enter your last name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters';
    }
    if (!form.permission) {
      next.permission = 'Please confirm permission to reply via email';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setReceipt({
        refId: `AS-${Math.floor(100000 + Math.random() * 900000)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        topic,
      });
      setSubmitted(true);
    }, 650);
  };

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${topic}] Inquiry from ${form.firstName} ${form.lastName}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n—\nFrom: ${form.firstName} ${form.lastName}\nEmail: ${form.email}\nTopic: ${topic}`
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#0a0a0a] border-t border-gray-900 pt-24 sm:pt-28 pb-0 overflow-hidden"
    >
      {/* Subtle architectural dark grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Ambient soft glow behind centered Contact title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[36rem] h-40 rounded-full bg-[#ff2a2a]/14 blur-[110px] z-0"
      />

      {/* Centered, Balanced "CONTACT" Heading cleanly above the card */}
      <div
        className="relative z-10 text-center px-6 mb-10 sm:mb-12 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY * 0.22 - 14}px, 0)` }}
      >
        <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono uppercase tracking-[0.26em] text-[#ff4d4d] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a] animate-pulse" />
          Get In Touch
        </p>
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black uppercase tracking-[0.12em] leading-none bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent select-none">
          Contact
        </h2>
      </div>

      {/* Realistic Split-Card Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-0 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-none sm:rounded-t-[2rem] overflow-hidden shadow-[0_-30px_90px_rgba(0,0,0,0.65)] border-t border-x border-white/10">
          {/* LEFT: Dark Realistic Contact Details Sidebar */}
          <aside className="lg:col-span-5 bg-[#121215] text-white p-8 sm:p-10 md:p-12 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              {/* Live availability badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-400/25 text-emerald-300 text-xs font-semibold mb-7">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Available for Hire • 2026
              </div>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Let’s build something{' '}
                <span className="text-[#ff2a2a]">reliable</span> together.
              </h2>
              <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-sm">
                Looking for an entry-level Java Developer, Spring Boot Backend, or Full-Stack role.
                Reach out directly or send a quick note via the form.
              </p>

              {/* Tactile Direct Contact Cards with one-click Copy */}
              <div className="mt-8 space-y-3">
                <div className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#ff2a2a]/50 transition-colors">
                  <a href={PROFILE.emailHref} className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#ff2a2a]/15 text-[#ff4d4d] flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                        Email Address
                      </p>
                      <p className="text-sm font-semibold text-white truncate">{PROFILE.email}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </div>

                <div className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#ff2a2a]/50 transition-colors">
                  <a href={PROFILE.phoneHref} className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#ff2a2a]/15 text-[#ff4d4d] flex items-center justify-center shrink-0">
                      <Phone size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                        Phone / WhatsApp
                      </p>
                      <p className="text-sm font-semibold text-white">{PROFILE.phone}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.06] text-gray-300 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-white">{PROFILE.location}, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom row: response time + social icon buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <p className="inline-flex items-center gap-2 text-xs text-gray-400 font-medium">
                <Clock size={14} className="text-[#ff4d4d]" />
                Usually replies within 24 hours
              </p>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub Profile"
                  className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-[#ff2a2a] hover:border-[#ff2a2a] text-white flex items-center justify-center transition-all"
                >
                  <Github size={16} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn Profile"
                  className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-[#ff2a2a] hover:border-[#ff2a2a] text-white flex items-center justify-center transition-all"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </aside>

          {/* RIGHT: Solid Signature #ff2a2a Realistic Form Panel */}
          <div className="lg:col-span-7 bg-[#ff2a2a] text-white p-8 sm:p-10 md:p-12 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
            {submitted ? (
              <div className="h-full flex flex-col justify-center py-8 gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center">
                  <CheckCircle2 size={30} className="text-white" />
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-red-100 mb-2">
                    Message Prepared • Ref #{receipt?.refId}
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-black tracking-tight">
                    Thanks, {form.firstName}!
                  </h3>
                  <p className="mt-3 text-red-50 text-sm sm:text-base max-w-lg leading-relaxed">
                    Your inquiry is formatted and ready to send. Open your email client below to
                    deliver it directly to <span className="font-bold underline">{PROFILE.email}</span>.
                  </p>
                </div>

                {/* Realistic message receipt summary */}
                <div className="rounded-2xl bg-black/15 border border-white/20 p-5 text-sm space-y-2 max-w-lg">
                  <div className="flex justify-between text-xs font-mono text-red-100 border-b border-white/15 pb-2">
                    <span>Topic: {receipt?.topic}</span>
                    <span>{receipt?.timestamp}</span>
                  </div>
                  <p className="font-semibold">
                    {form.firstName} {form.lastName}{' '}
                    <span className="font-normal text-red-100">&lt;{form.email}&gt;</span>
                  </p>
                  <p className="text-red-50/95 leading-relaxed line-clamp-3">{form.message}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#d91c1c] font-extrabold text-sm shadow-lg hover:bg-gray-950 hover:text-white transition-all"
                  >
                    Open Email App
                    <ArrowRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        firstName: '',
                        lastName: '',
                        email: '',
                        message: '',
                        permission: false,
                      });
                    }}
                    className="px-6 py-3.5 rounded-xl bg-black/15 border border-white/35 text-white font-bold text-sm hover:bg-black/25 transition-colors cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-red-100">
                    Send a Message
                  </p>
                  <span className="text-[11px] font-mono text-white/80">* Required fields</span>
                </div>

                {/* Inquiry Topic Selector Chips */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/90 mb-2.5">
                    What is this regarding?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => {
                      const active = topic === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTopic(t)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-white text-[#d91c1c] border-white shadow-sm'
                              : 'bg-black/12 text-white border-white/25 hover:bg-black/22'
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/95 mb-1.5"
                    >
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="Anshul"
                      className={`w-full rounded-xl bg-black/15 border px-4 py-3 text-sm text-white placeholder-white/55 outline-none focus:bg-black/22 transition-all ${
                        errors.firstName
                          ? 'border-yellow-200 ring-2 ring-yellow-200/40'
                          : 'border-white/25 focus:border-white'
                      }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs font-semibold text-yellow-100">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/95 mb-1.5"
                    >
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Shende"
                      className={`w-full rounded-xl bg-black/15 border px-4 py-3 text-sm text-white placeholder-white/55 outline-none focus:bg-black/22 transition-all ${
                        errors.lastName
                          ? 'border-yellow-200 ring-2 ring-yellow-200/40'
                          : 'border-white/25 focus:border-white'
                      }`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs font-semibold text-yellow-100">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-white/95 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="anshulshende11@gmail.com"
                    className={`w-full rounded-xl bg-black/15 border px-4 py-3 text-sm text-white placeholder-white/55 outline-none focus:bg-black/22 transition-all ${
                      errors.email
                        ? 'border-yellow-200 ring-2 ring-yellow-200/40'
                        : 'border-white/25 focus:border-white'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-semibold text-yellow-100">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-bold uppercase tracking-wider text-white/95 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, team, or project you'd like to discuss..."
                    rows={4}
                    className={`w-full rounded-xl bg-black/15 border px-4 py-3 text-sm text-white placeholder-white/55 outline-none focus:bg-black/22 resize-none transition-all ${
                      errors.message
                        ? 'border-yellow-200 ring-2 ring-yellow-200/40'
                        : 'border-white/25 focus:border-white'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-semibold text-yellow-100">{errors.message}</p>
                  )}
                </div>

                {/* Consent + Submit */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs font-medium text-white/95">
                      <input
                        type="checkbox"
                        name="permission"
                        checked={form.permission}
                        onChange={handleChange}
                        className="mt-0.5 w-4 h-4 accent-black rounded cursor-pointer shrink-0"
                      />
                      <span>I give permission to contact me at this email address.</span>
                    </label>
                    {errors.permission && (
                      <p className="mt-1 text-xs font-semibold text-yellow-100">
                        {errors.permission}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gray-950 text-white font-extrabold text-sm shadow-lg hover:bg-white hover:text-[#d91c1c] disabled:opacity-70 transition-all duration-300 cursor-pointer shrink-0"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Preparing...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
