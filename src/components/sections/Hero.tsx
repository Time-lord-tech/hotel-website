import { ArrowDownRight } from 'lucide-react';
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
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] leading-[0.98] tracking-tight text-white mb-6">
              The Art of Quiet Luxury.
            </h1>

            <p className="text-base sm:text-lg text-[#F4F1ED]/85 max-w-xl leading-relaxed mb-8">
              Sunlit limestone residences, wood-fired gastronomy, and thermal spa rituals crafted for restorative stays and direct reservations.
            </p>

            <div>
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#C9A45C] text-[#1C1917] text-sm font-semibold hover:bg-[#d9b672] transition-colors"
              >
                <span>Reserve your suite</span>
                <ArrowDownRight className="w-4 h-4" />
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
              <div className="border-b border-white/15 pb-4 mb-4">
                <p className="font-serif text-2xl text-white">Direct guest privileges</p>
                <p className="text-sm text-[#E6C783] mt-1">
                  Best-rate guarantee with zero intermediary fees
                </p>
              </div>

              <dl className="divide-y divide-white/12 text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-white/70">Architectural residences</dt>
                  <dd className="font-serif text-lg text-white tabular-nums">42 private suites</dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-white/70">Dedicated concierge</dt>
                  <dd className="font-serif text-lg text-white tabular-nums">24-hour service</dd>
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-4">
                  <dt className="text-white/70">Direct-stay inclusions</dt>
                  <dd className="font-serif text-lg text-white tabular-nums">Breakfast &amp; 2 PM checkout</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
