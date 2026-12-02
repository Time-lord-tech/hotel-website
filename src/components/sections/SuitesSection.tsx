import { useRef, useState } from 'react';
import { ArrowUpRight, BedDouble, CheckCircle2, Maximize2, Users, X } from 'lucide-react';
import { suitesData, type SuiteItem } from '../../data/hotelData';

type SuitesSectionProps = {
  onSelectSuite: (suiteName: string) => void;
};

export default function SuitesSection({ onSelectSuite }: SuitesSectionProps) {
  const [activeSuite, setActiveSuite] = useState<SuiteItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = (suite: SuiteItem) => {
    setActiveSuite(suite);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeModal = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setActiveSuite(null);
  };

  const handleReserveSuite = (suiteName: string) => {
    onSelectSuite(suiteName);
    closeModal();
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="suites" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.26em] text-[#7A5C21] font-semibold mb-3">
            Residences &amp; Suites
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917] leading-tight">
            Spaces shaped by light, stone, and stillness.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#1C1917]/70 max-w-md">
          Inspect floor details and amenities for each architectural suite, then lock in direct-booking rates with zero intermediary fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {suitesData.map((suite) => (
          <article
            key={suite.id}
            className="group rounded-3xl overflow-hidden bg-white border border-[#1C1917]/10 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#1C1917]">
              <img
                src={suite.image}
                alt={`${suite.name} interior at Luxe Hotels`}
                width={1000}
                height={625}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1C1917]/85 text-[#E6C783] text-[11px] uppercase tracking-[0.18em] font-medium backdrop-blur-sm">
                {suite.category}
              </span>
              <span className="absolute bottom-4 right-4 px-4 py-1.5 rounded-full bg-[#F4F1ED] text-[#1C1917] text-sm font-semibold shadow-md">
                ${suite.ratePerNight}
                <span className="text-xs font-normal text-[#1C1917]/65"> / night</span>
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] mb-2">
                  {suite.name}
                </h3>
                <p className="text-sm text-[#1C1917]/72 leading-relaxed mb-5">
                  {suite.summary}
                </p>

                <div className="flex flex-wrap gap-4 text-xs text-[#1C1917]/75 border-y border-[#1C1917]/10 py-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-[#7A5C21]" />
                    {suite.size}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#7A5C21]" />
                    {suite.occupancy}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-[#7A5C21]" />
                    {suite.bedding}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModal(suite)}
                  className="flex-1 min-h-[44px] px-4 rounded-full border border-[#1C1917]/25 text-xs font-semibold uppercase tracking-[0.15em] text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors cursor-pointer"
                >
                  Suite Details
                </button>
                <button
                  type="button"
                  onClick={() => handleReserveSuite(suite.name)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#1C1917] text-[#F4F1ED] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#7A5C21] transition-colors cursor-pointer"
                >
                  <span>Select Suite</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="luxe-suite-dialog-title"
        className="luxe-modal"
        onCancel={closeModal}
        onClose={() => setActiveSuite(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {activeSuite && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#E6C783]">
                  {activeSuite.category} · {activeSuite.size}
                </p>
                <h3
                  id="luxe-suite-dialog-title"
                  className="font-serif text-2xl sm:text-3xl text-white mt-1"
                >
                  {activeSuite.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close suite details"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#1C1917] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 rounded-2xl overflow-hidden aspect-[16/9]">
              <img
                src={activeSuite.image}
                alt={activeSuite.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
              {activeSuite.summary}
            </p>

            <div className="mt-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#E6C783] font-semibold mb-3">
                Included In-Suite Amenities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white/85">
                {activeSuite.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-white/55 block">
                  Direct Nightly Rate
                </span>
                <span className="font-serif text-2xl text-white">
                  ${activeSuite.ratePerNight}{' '}
                  <span className="text-sm font-sans text-white/60">/ night</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleReserveSuite(activeSuite.name)}
                className="min-h-[46px] px-7 rounded-full bg-[#C9A45C] text-[#1C1917] text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d9b672] transition-colors cursor-pointer"
              >
                Reserve This Suite
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
