import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1C1917] text-[#F4F1ED]/70 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <a
          href="#top"
          className="font-serif text-2xl tracking-[0.28em] text-white font-semibold"
        >
          LUXE
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.18em]" aria-label="Footer navigation">
          <a href="#suites" className="hover:text-[#E6C783] transition-colors min-h-[44px] inline-flex items-center">
            Suites
          </a>
          <a href="#services" className="hover:text-[#E6C783] transition-colors min-h-[44px] inline-flex items-center">
            Experiences
          </a>
          <a href="#book" className="hover:text-[#E6C783] transition-colors min-h-[44px] inline-flex items-center">
            Reservations
          </a>
          <a href="#explore" className="hover:text-[#E6C783] transition-colors min-h-[44px] inline-flex items-center">
            Concierge
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <p className="text-xs text-white/55">
            &copy; {new Date().getFullYear()} Luxe Hotels &amp; Resorts.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
