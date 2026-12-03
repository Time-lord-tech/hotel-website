import { useState } from 'react';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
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
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
              Curated Surroundings
            </h2>
            <p className="text-base text-[#1C1917]/75 mt-2">
              Concierge recommendations for nearby dining, thermal wellness, and cultural landmarks.
            </p>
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

            <div
              className="inline-flex items-center p-1 rounded-full bg-white border border-[#1C1917]/15 self-start"
              role="tablist"
              aria-label="Filter guide category"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1C1917] text-[#F4F1ED]'
                      : 'text-[#1C1917]/75 hover:text-[#1C1917]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 border-t border-[#1C1917]/15 pt-10">
          {filtered.map((spot) => (
            <article
              key={spot.id}
              className="flex flex-col justify-between gap-4 border-b border-[#1C1917]/12 pb-6"
            >
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] mb-1">
                  {spot.name}
                </h3>
                <p className="inline-flex items-center gap-2 text-sm text-[#7A5C21] font-medium mb-3">
                  <span>{spot.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#1C1917]/65 font-normal">
                    <MapPin className="w-3.5 h-3.5 text-[#7A5C21]" />
                    {spot.distance}
                  </span>
                </p>
                <p className="text-base text-[#1C1917]/75 leading-relaxed">
                  {spot.description}
                </p>
              </div>

              <a
                href={spot.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5C21] hover:text-[#1C1917] transition-colors min-h-[44px]"
              >
                <span>Open directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-base text-[#1C1917]/65 py-10">
            No neighborhood highlights matched your search. Try selecting All categories.
          </p>
        )}
      </div>
    </section>
  );
}
