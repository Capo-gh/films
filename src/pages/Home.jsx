import { Link } from 'react-router-dom'

const pillars = [
  {
    tag: 'Watch',
    title: 'Curated Screenings',
    desc: 'Films across genres, eras, and cultures — selected to provoke, inspire, and connect.',
  },
  {
    tag: 'Discuss',
    title: 'Guided Analysis',
    desc: 'Break films down together. Visual language, narrative structure, what they made us feel.',
  },
  {
    tag: 'Explore',
    title: 'Quebec in Winter',
    desc: 'The location is part of the experience. We go outside. The place shapes the work.',
  },
  {
    tag: 'Create',
    title: 'Original Work',
    desc: 'Writing, photography, visual storytelling — whatever form feels right. No skill required.',
  },
]

const forWho = [
  'Film lovers & cinephiles',
  'Curious creatives',
  'People who enjoy deep conversation',
  'Anyone who wants to see differently',
]

export default function Home() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-[#08090e]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(20,184,166,0.12),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_80%,rgba(96,165,250,0.05),transparent)]" />

        {/* Horizontal rule lines (decorative) */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-y-32" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent translate-y-32" />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Date badge */}
          <div className="inline-flex items-center gap-4 mb-10">
            <span className="w-10 h-px bg-teal-500/40" />
            <span className="text-teal-400 text-xs tracking-[0.35em] uppercase">
              Dec 30 — Jan 1 &nbsp;·&nbsp; Quebec
            </span>
            <span className="w-10 h-px bg-teal-500/40" />
          </div>

          {/* Main headline */}
          <h1 className="font-display leading-none tracking-tight text-white mb-4">
            <span className="block text-[clamp(4rem,18vw,14rem)]">A FILM</span>
            <span className="block text-[clamp(4rem,18vw,14rem)] text-gradient">RETREAT</span>
          </h1>

          {/* Sub */}
          <p className="text-white/40 text-base md:text-lg tracking-widest uppercase mt-6 mb-14 font-light">
            Cinema beyond the screen
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-9 py-4 bg-teal-500 hover:bg-teal-400 text-[#08090e] font-semibold text-xs tracking-[0.2em] uppercase rounded-full transition-all hover:shadow-[0_0_35px_rgba(45,212,191,0.35)]"
            >
              Register Interest
            </Link>
            <Link
              to="/experience"
              className="px-9 py-4 border border-white/15 hover:border-white/30 text-white/70 hover:text-white font-medium text-xs tracking-[0.2em] uppercase rounded-full transition-all"
            >
              Explore the Experience
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="w-px h-14 bg-gradient-to-b from-white/20 to-transparent" />
          <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase rotate-0">Scroll</span>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden border border-white/[0.04]">
          {pillars.map(({ tag, title, desc }) => (
            <div
              key={title}
              className="bg-[#08090e] hover:bg-[#0d1018] p-8 group transition-colors duration-300"
            >
              <span className="inline-block text-teal-400 text-[10px] tracking-[0.3em] uppercase border border-teal-500/30 rounded-full px-3 py-1 mb-6">
                {tag}
              </span>
              <h3 className="text-white font-semibold text-sm mb-3 group-hover:text-teal-400 transition-colors">
                {title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONCEPT ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: copy */}
          <div>
            <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-5">The Concept</p>
            <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-white mb-8">
              NOT A<br />VACATION.<br />
              <span className="text-white/30">A GATHERING.</span>
            </h2>
            <p className="text-white/50 leading-loose mb-6 text-sm">
              For people who love film — how it's made, how it feels, how it shapes the
              way we see the world. Over three days we'll watch, discuss, explore, and create.
            </p>
            <Link
              to="/experience"
              className="inline-flex items-center gap-3 text-teal-400 text-xs tracking-[0.2em] uppercase hover:gap-5 transition-all duration-300"
            >
              See what we do
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Right: for who */}
          <div>
            <p className="text-white/20 text-[10px] tracking-[0.35em] uppercase mb-6">Who it's for</p>
            <div className="space-y-3">
              {forWho.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 border border-white/[0.06] rounded-xl hover:border-teal-500/20 hover:bg-teal-500/[0.03] transition-all duration-200 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0 group-hover:scale-150 transition-transform" />
                  <span className="text-white/60 text-sm group-hover:text-white/80 transition-colors">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-white/25 text-xs italic text-center mt-8 leading-relaxed">
              You don't need to be a filmmaker.<br />
              You just need to care about cinema.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-950/40 via-[#0d1520] to-blue-950/30 border border-teal-500/15 p-16 text-center">
          {/* Glow behind */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-teal-500/10 blur-3xl rounded-full" />
          <div className="relative z-10">
            <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-4">Intentionally Small</p>
            <h2 className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white mb-4">
              LIMITED<br />SPOTS
            </h2>
            <p className="text-white/40 text-sm mb-10">Register your interest. We'll be in touch with next steps.</p>
            <Link
              to="/register"
              className="inline-flex px-10 py-4 bg-teal-500 hover:bg-teal-400 text-[#08090e] font-semibold text-xs tracking-[0.2em] uppercase rounded-full transition-all hover:shadow-[0_0_40px_rgba(45,212,191,0.4)]"
            >
              Register Your Interest
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
