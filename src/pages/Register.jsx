import { useState } from 'react'

const filmPrefs = [
  'Drama',
  'Art-house / Experimental',
  'Documentary',
  'World Cinema',
  'Thriller',
  'Romance',
  'Animation',
  'Classics',
  'Contemporary / Modern',
]

const drawOptions = [
  'Watching and discussing films',
  'Creative expression',
  'Meeting like-minded people',
  'Learning film theory / visual language',
  'Reflection and inspiration',
  'Exploring a new place',
]

function Checkbox({ label, checked, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`w-full px-4 py-3.5 rounded-xl text-sm text-left transition-all duration-150 flex items-center gap-3 ${
        checked
          ? 'bg-teal-500/10 border border-teal-500/40 text-teal-400'
          : 'border border-white/[0.07] text-white/40 hover:border-white/20 hover:text-white/60'
      }`}
    >
      <span
        className={`w-4 h-4 rounded flex-shrink-0 border flex items-center justify-center transition-all ${
          checked ? 'bg-teal-500 border-teal-500' : 'border-white/20'
        }`}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4l3 3 5-6" stroke="#08090e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label}
    </button>
  )
}

export default function Register() {
  const [prefs, setPrefs] = useState([])
  const [draws, setDraws] = useState([])
  const [submitted, setSubmitted] = useState(false)

  const toggle = (list, setList, val) =>
    setList(prev => prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val])

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          {/* Check icon */}
          <div className="relative w-20 h-20 mx-auto mb-10">
            <div className="absolute inset-0 rounded-full bg-teal-500/10 animate-ping opacity-30" />
            <div className="relative w-20 h-20 rounded-full border border-teal-500/30 bg-teal-500/5 flex items-center justify-center">
              <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
                <path d="M2 11l8 9L26 2" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-4">Submitted</p>
          <h2 className="font-display text-5xl text-white mb-5">YOU'RE IN<br />THE LOOP</h2>
          <p className="text-white/40 text-sm leading-relaxed">
            We'll be in touch with next steps as spots get confirmed. Watch your inbox.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16">
      {/* ── PAGE HERO ── */}
      <section className="relative py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(20,184,166,0.09),transparent)]" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-5">Join Us</p>
          <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none text-white mb-6">
            REGISTER
          </h1>
          <p className="text-white/40 text-sm leading-relaxed">
            This retreat is intentionally small.
            Register your interest below and we'll reach out with next steps.
          </p>
        </div>
      </section>

      {/* ── FORM ── */}
      <section className="max-w-2xl mx-auto px-6 pb-32">
        <form
          onSubmit={e => { e.preventDefault(); setSubmitted(true) }}
          className="space-y-10"
        >
          {/* Name */}
          <div>
            <label className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Your name"
              className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-teal-500/50 rounded-xl px-5 py-4 text-white text-sm placeholder-white/20 outline-none transition-colors duration-200"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-teal-500/50 rounded-xl px-5 py-4 text-white text-sm placeholder-white/20 outline-none transition-colors duration-200"
            />
          </div>

          {/* Film preferences */}
          <div>
            <label className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-1">
              Film Preferences
            </label>
            <p className="text-white/20 text-xs mb-5">Select all that apply</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filmPrefs.map(p => (
                <Checkbox
                  key={p}
                  label={p}
                  checked={prefs.includes(p)}
                  onChange={() => toggle(prefs, setPrefs, p)}
                />
              ))}
            </div>
          </div>

          {/* What draws you */}
          <div>
            <label className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-5">
              What draws you most to this retreat?
            </label>
            <div className="space-y-2">
              {drawOptions.map(d => (
                <Checkbox
                  key={d}
                  label={d}
                  checked={draws.includes(d)}
                  onChange={() => toggle(draws, setDraws, d)}
                />
              ))}
            </div>
          </div>

          {/* Open text */}
          <div>
            <label className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">
              What kind of films or experiences would you love to explore here?
            </label>
            <textarea
              rows={5}
              placeholder="Share your thoughts..."
              className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-teal-500/50 rounded-xl px-5 py-4 text-white text-sm placeholder-white/20 outline-none resize-none transition-colors duration-200 leading-relaxed"
            />
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.05]" />

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-5 bg-teal-500 hover:bg-teal-400 text-[#08090e] font-semibold text-xs tracking-[0.25em] uppercase rounded-xl transition-all duration-200 hover:shadow-[0_0_40px_rgba(45,212,191,0.3)]"
          >
            Submit &amp; Stay in the Loop
          </button>

          <p className="text-center text-white/20 text-xs">
            We'll only contact you about this retreat.
          </p>
        </form>
      </section>
    </div>
  )
}
