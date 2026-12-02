import { Star } from 'lucide-react';
import { reviewsData } from '../../data/hotelData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#1C1917] text-[#F4F1ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#E6C783] font-semibold mb-3">
            Guest Impressions
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white">
            Quietly unforgettable stays.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsData.map((rev) => (
            <article
              key={rev.author}
              className="rounded-3xl bg-white/[0.04] border border-white/12 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-5" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 fill-[#C9A45C] text-[#C9A45C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-serif text-lg sm:text-xl leading-relaxed text-white/90">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="text-sm font-semibold text-white">{rev.author}</div>
                <div className="text-xs text-[#E6C783]/85 mt-0.5">{rev.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
