import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
          {/* Brand */}
          <div>
            <p className="font-display text-3xl tracking-[0.2em] text-white mb-3">
              FILM<span className="text-teal-400">·</span>QC
            </p>
            <p className="text-white/30 text-sm">December 30 – January 1 · Quebec</p>
            <p className="text-white/20 text-xs mt-2">More details shared with registered participants.</p>
          </div>

          {/* Links */}
          <div className="flex gap-12">
            <div className="flex flex-col gap-3">
              <p className="text-xs tracking-[0.2em] uppercase text-white/20 mb-1">Navigate</p>
              {[
                { label: 'Experience', to: '/experience' },
                { label: 'Films', to: '/films' },
                { label: 'Register', to: '/register' },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-sm text-white/40 hover:text-teal-400 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            A curated experience for people who care about cinema.
          </p>
          <div className="w-8 h-px bg-teal-500/30" />
        </div>
      </div>
    </footer>
  )
}
