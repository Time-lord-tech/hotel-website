import { reviewsData } from '../../data/hotelData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#1C1917] text-[#F4F1ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <h2 className="font-serif text-4xl sm:text-5xl text-white">
            Quietly unforgettable stays.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviewsData.map((rev) => (
            <figure
              key={rev.author}
              className="border-t border-white/20 pt-6 flex flex-col justify-between gap-6"
            >
              <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-white/90">
                &ldquo;{rev.quote}&rdquo;
              </blockquote>
              <figcaption>
                <div className="text-sm font-semibold text-white">{rev.author}</div>
                <div className="text-sm text-[#E6C783]/85 mt-0.5">{rev.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
