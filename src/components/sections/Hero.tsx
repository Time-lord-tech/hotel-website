import { ArrowDownRight, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#1C1917] text-[#F4F1ED]"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1800&auto=format&fit=crop"
          alt="Luxe Hotels architectural facade surrounded by tranquil courtyard water"
          width={1800}
          height={1200}
          fetchPriority="high"
          loading="eager"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/55 to-[#1C1917]/35" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C9A45C]/45 text-[11px] uppercase tracking-[0.24em] text-[#E6C783] mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              Architectural Sanctuary · Five-Star Hospitality
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] leading-[0.98] tracking-tight text-white mb-6">
              The Art of<br />
              Quiet <span className="italic text-[#E6C783]">Luxury.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#F4F1ED]/85 max-w-xl leading-relaxed mb-8">
              Sunlit limestone residences, wood-fired gastronomy, and thermal spa rituals crafted for travelers seeking restorative calm and direct-booking privileges.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#C9A45C] text-[#1C1917] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] hover:bg-[#d9b672] transition-colors"
              >
                <span>Reserve Your Suite</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#suites"
                className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full border border-white/35 bg-white/5 text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-[#1C1917] transition-colors"
              >
                Explore Suites
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-[#1C1917]/88 backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4 mb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#E6C783]">
                    Direct Guest Privileges
                  </p>
                  <p className="font-serif text-xl text-white mt-0.5">Best-Rate Guarantee</p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/40 text-xs font-semibold text-[#E6C783]">
                  <Star className="w-3.5 h-3.5 fill-[#C9A45C] text-[#C9A45C]" />
                  4.9 / 5
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center mb-5">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                  <div className="font-serif text-2xl text-white">42</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/65 mt-1">
                    Private Suites
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                  <div className="font-serif text-2xl text-white">24/7</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/65 mt-1">
                    Concierge
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                  <div className="font-serif text-2xl text-white">2 PM</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/65 mt-1">
                    Late Checkout
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-white/75">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>Complimentary artisan breakfast &amp; thermal spa access on all direct bookings.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
