import { useState } from 'react'

const genres = ['All', 'Drama', 'Animation', 'Action', 'Art House', 'Thriller', 'Documentary']

const films = [
  {
    title: 'The Wonderful Story of Henry Sugar',
    director: 'Wes Anderson',
    year: '2023',
    genre: 'Art House',
    palette: ['#d97706', '#92400e', '#1c1007'],
  },
  {
    title: 'Sinners',
    director: 'Ryan Coogler',
    year: '2025',
    genre: 'Thriller',
    palette: ['#991b1b', '#7f1d1d', '#0f0404'],
  },
  {
    title: 'The French Dispatch',
    director: 'Wes Anderson',
    year: '2021',
    genre: 'Art House',
    palette: ['#374151', '#1f2937', '#060809'],
  },
  {
    title: 'Entergalactic',
    director: 'Kid Cudi',
    year: '2022',
    genre: 'Animation',
    palette: ['#7c3aed', '#4c1d95', '#0d0519'],
  },
  {
    title: 'Past Lives',
    director: 'Celine Song',
    year: '2023',
    genre: 'Drama',
    palette: ['#1d4ed8', '#1e3a8a', '#050b1a'],
  },
  {
    title: 'Tár',
    director: 'Todd Field',
    year: '2022',
    genre: 'Drama',
    palette: ['#44403c', '#292524', '#080706'],
  },
  {
    title: 'All of Us Strangers',
    director: 'Andrew Haigh',
    year: '2023',
    genre: 'Drama',
    palette: ['#4338ca', '#312e81', '#06050f'],
  },
  {
    title: 'Aftersun',
    director: 'Charlotte Wells',
    year: '2022',
    genre: 'Drama',
    palette: ['#0e7490', '#164e63', '#020c10'],
  },
  {
    title: 'Perfect Days',
    director: 'Wim Wenders',
    year: '2023',
    genre: 'Drama',
    palette: ['#15803d', '#14532d', '#030d06'],
  },
  {
    title: 'The Zone of Interest',
    director: 'Jonathan Glazer',
    year: '2023',
    genre: 'Documentary',
    palette: ['#6b7280', '#374151', '#080909'],
  },
  {
    title: 'Spider-Man: Into the Spider-Verse',
    director: 'Lord & Miller',
    year: '2018',
    genre: 'Animation',
    palette: ['#db2777', '#9d174d', '#0f0309'],
  },
  {
    title: 'Drive',
    director: 'Nicolas Winding Refn',
    year: '2011',
    genre: 'Action',
    palette: ['#ec4899', '#831843', '#0f0309'],
  },
]

export default function Films() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? films : films.filter(f => f.genre === active)

  return (
    <div className="pt-16">
      {/* ── PAGE HERO ── */}
      <section className="relative py-32 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(96,165,250,0.08),transparent)]" />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-teal-400 text-[10px] tracking-[0.35em] uppercase mb-5">The Lineup</p>
          <h1 className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-none text-white mb-6">
            FILMS THAT<br />INSPIRE US
          </h1>
          <p className="text-white/40 text-sm max-w-sm mx-auto">
            A preview of the kinds of films we watch, break down, and respond to.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">
        {/* Genre filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-16">
          {genres.map(g => (
            <button
              key={g}
              onClick={() => setActive(g)}
              className={`px-5 py-2 rounded-full text-[10px] tracking-[0.2em] uppercase transition-all duration-200 ${
                active === g
                  ? 'bg-teal-500 text-[#08090e] font-semibold shadow-[0_0_20px_rgba(20,184,166,0.25)]'
                  : 'border border-white/10 text-white/40 hover:border-white/25 hover:text-white/70'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Film grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map(({ title, director, year, genre, palette }) => (
            <div
              key={title}
              className="aspect-[2/3] rounded-xl overflow-hidden relative group cursor-default select-none"
              style={{
                background: `linear-gradient(160deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`,
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

              {/* Grain texture */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Genre badge */}
              <div className="absolute top-3 left-3">
                <span className="text-[9px] text-white/70 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1 tracking-wider uppercase">
                  {genre}
                </span>
              </div>

              {/* Film info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-semibold leading-snug mb-0.5">{title}</p>
                <p className="text-white/40 text-[10px]">{director} · {year}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-white/20 text-xs mt-16 italic">
          Final film selection will vary. These represent the spirit and range of what we watch.
        </p>
      </section>
    </div>
  )
}
