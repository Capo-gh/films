import { Link } from 'react-router-dom'

const activities = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 8l4 2-4 2V8z" fill="currentColor" />
      </svg>
    ),
    title: 'Curated Screenings',
    desc: 'Films across genres, eras, and cultures — selected to provoke, inspire, and connect.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 6h12M4 10h8M4 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Guided Discussion',
    desc: 'Group analysis of each film — themes, visual language, emotional texture.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.93 4.93l1.41 1.41M13.66 13.66l1.41 1.41M4.93 15.07l1.41-1.41M13.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Film Theory',
    desc: 'Accessible sessions on color, storytelling, visual language. No background needed.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 17l4-4 3 3 7-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Creative Exercises',
    desc: 'Activities inspired by the films and the surrounding Quebec landscape.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="7" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1 17c0-3 2.7-5 6-5M13 12c3.3 0 6 2 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Shared Reflection',
    desc: 'Space to connect and think without pressure. Community is at the core.',
  },
]

const rhythm = [
  { num: '01', time: 'Morning', desc: 'Light reflection, conversation, or theory session' },
  { num: '02', time: 'Midday', desc: 'Film screening + guided discussion' },
  { num: '03', time: 'Afternoon', desc: 'Exploration of the surrounding location in Quebec' },
  { num: '04', time: 'Evening', desc: 'Creative activity — writing, visual storytelling, or genre-based expression' },
  { num: '05', time: 'Night', desc: 'Informal conversations, shared reflections, optional screenings' },
]

const expressions = [
  {
    type: 'Written',
    examples: 'Poetry, reflection, micro-essay, or story',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 17l2-2 10-10 2 2-10 10-2 2H3v-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    type: 'Visual',
    examples: 'Photo series, short video, or moodboard',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8.5" cy="10.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 16l5-5 4 4 3-3 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    type: 'Interpretive',
    examples: 'A genre-based interpretation of place or film',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3l2.5 5.5L20 9.5l-4 4 1 5.5L12 16.5 7 19l1-5.5-4-4 5.5-.5L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Experience() {
  return (
    <div className="pt-16">
      {/* ── PAGE HERO ── */}
      <section className="relative py-12 md:py-16 lg:py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(20,184,166,0.10),transparent)]" />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-5">The Experience</p>
          <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none text-white mb-6">
            WHAT<br />THIS IS
          </h1>
          <p className="text-white/40 text-base leading-relaxed max-w-xl mx-auto">
            For people who already love film — casually or deeply — and want to experience it differently.
            Blends viewing, conversation, reflection, and creativity.
          </p>
        </div>
      </section>

      {/* ── ACTIVITIES GRID ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activities.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="group p-8 border border-white/[0.06] rounded-2xl hover:border-teal-500/20 hover:bg-teal-500/[0.03] transition-all duration-300"
            >
              <span className="text-teal-400 mb-5 block">{icon}</span>
              <h3 className="text-white font-semibold text-sm mb-3 group-hover:text-teal-400 transition-colors">
                {title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── RHYTHM / SCHEDULE ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        {/* Section header */}
        <div className="max-w-xl mb-16">
          <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-5">The Rhythm</p>
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white">
            WHAT THE<br />DAYS FEEL<br />LIKE
          </h2>
        </div>

        {/* Timeline rows */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/40 via-teal-500/10 to-transparent hidden md:block" />

          <div className="space-y-1">
            {rhythm.map(({ num, time, desc }) => (
              <div
                key={num}
                className="group flex gap-8 py-7 border-b border-white/[0.05] hover:bg-white/[0.015] -mx-4 px-4 rounded-xl transition-colors duration-200"
              >
                {/* Dot + num */}
                <div className="hidden md:flex flex-col items-center gap-1 w-12 flex-shrink-0 pt-0.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-teal-500/40 group-hover:border-teal-500 group-hover:bg-teal-500 transition-all flex-shrink-0" />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-14 flex-1">
                  <div className="flex items-center gap-3 md:w-28 flex-shrink-0">
                    <span className="text-white/20 text-[10px] font-display">{num}</span>
                    <span className="text-teal-400 text-[10px] tracking-[0.25em] uppercase">{time}</span>
                  </div>
                  <p className="text-white/50 text-sm group-hover:text-white/80 transition-colors leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/25 text-xs italic text-center mt-14 tracking-wide">
          Flexibility, presence, and shared experience.
        </p>
      </section>

      {/* ── EXPRESSION ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-5">Expression</p>
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white mb-6">
            CREATE · REFLECT<br />· RESPOND
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            Participants will be invited — not forced — to create something during the retreat.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {expressions.map(({ type, examples, icon }) => (
            <div
              key={type}
              className="group p-10 border border-white/[0.06] rounded-2xl text-center hover:border-teal-500/25 hover:bg-[radial-gradient(circle_at_50%_0%,rgba(20,184,166,0.06),transparent)] transition-all duration-300"
            >
              <span className="text-teal-400 mb-6 block mx-auto w-fit">{icon}</span>
              <h3 className="font-serif italic text-xl text-white mb-3">{type}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{examples}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="font-serif italic text-white/50 text-base">This is about expression, not performance.</p>
          <p className="text-white/25 text-xs mt-2">No skill level required.</p>
        </div>
      </section>

      {/* ── LOCATION ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] p-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-[#0d1018] to-teal-950/20" />
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-full border border-teal-500/30 flex items-center justify-center mx-auto mb-8">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-teal-400">
                <path d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5z" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-4">The Location</p>
            <h2 className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white mb-6">
              SOMEWHERE<br />IN QUEBEC
            </h2>
            <p className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed mb-3">
              The exact location will be shared with confirmed participants.
            </p>
            <p className="text-white/25 text-xs max-w-md mx-auto leading-relaxed italic">
              Expect a quiet, inspiring setting — chosen intentionally to complement the retreat.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20 text-center">
        <p className="text-white/30 text-sm mb-6">Ready to join?</p>
        <Link
          to="/register"
          className="inline-flex px-9 py-4 bg-teal-500 hover:bg-teal-400 text-[#08090e] font-semibold text-xs tracking-[0.2em] uppercase rounded-full transition-all hover:shadow-[0_0_35px_rgba(45,212,191,0.35)]"
        >
          Register Your Interest
        </Link>
      </section>
    </div>
  )
}
