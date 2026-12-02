import { useState } from 'react';
import { ArrowUpRight, Compass, MapPin, Search } from 'lucide-react';
import { conciergeSpots, type ConciergeSpot } from '../../data/hotelData';

const categories: Array<'All' | ConciergeSpot['category']> = [
  'All',
  'Dining',
  'Wellness',
  'Culture',
];

export default function ConciergeGuide() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ConciergeSpot['category']
  >('All');
  const [query, setQuery] = useState('');

  const filtered = conciergeSpots.filter((spot) => {
    const matchesCat =
      selectedCategory === 'All' || spot.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      spot.name.toLowerCase().includes(q) ||
      spot.description.toLowerCase().includes(q) ||
      spot.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section id="explore" className="py-20 sm:py-28 bg-[#EAE5DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#7A5C21] font-semibold mb-3">
              <Compass className="w-4 h-4" />
              Concierge Neighborhood Guide
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
              Curated Surroundings
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#1C1917]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="concierge-search" className="sr-only">
                Search neighborhood dining, wellness, or culture
              </label>
              <input
                id="concierge-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dining, coffee, galleries..."
                className="luxe-input pl-10 bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter guide category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[44px] px-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1C1917] text-[#F4F1ED]'
                      : 'bg-white text-[#1C1917]/75 border border-[#1C1917]/15 hover:border-[#1C1917]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((spot) => (
            <article
              key={spot.id}
              className="rounded-2xl bg-white border border-[#1C1917]/10 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#F4F1ED] text-[11px] uppercase tracking-[0.16em] text-[#7A5C21] font-semibold">
                    {spot.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#1C1917]/65">
                    <MapPin className="w-3.5 h-3.5 text-[#7A5C21]" />
                    {spot.distance}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] mb-2">
                  {spot.name}
                </h3>
                <p className="text-sm text-[#1C1917]/72 leading-relaxed">
                  {spot.description}
                </p>
              </div>

              <a
                href={spot.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21] hover:text-[#1C1917] transition-colors min-h-[44px]"
              >
                <span>Open Directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-[#1C1917]/65 py-10">
            No neighborhood highlights matched your search. Try selecting All categories.
          </p>
        )}
      </div>
    </section>
  );
}
