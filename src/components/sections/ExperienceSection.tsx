import { experiencesData } from '../../data/hotelData';

export default function ExperienceSection() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#EAE5DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#7A5C21] font-semibold mb-3">
            Signature Hospitality
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
            Curated Experiences
          </h2>
          <div className="w-16 h-px bg-[#7A5C21] mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiencesData.map((exp) => (
            <article
              key={exp.title}
              className="bg-white rounded-2xl overflow-hidden border border-[#1C1917]/10 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1C1917]">
                <img
                  src={exp.image}
                  alt={exp.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A5C21] font-semibold mb-1.5">
                  {exp.subtitle}
                </p>
                <h3 className="font-serif text-xl text-[#1C1917] mb-2">{exp.title}</h3>
                <p className="text-sm text-[#1C1917]/72 leading-relaxed">{exp.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
