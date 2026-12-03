import { experiencesData } from '../../data/hotelData';

export default function ExperienceSection() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#EAE5DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
            Curated Experiences
          </h2>
          <p className="text-base text-[#1C1917]/75 mt-3">
            Dining, thermal wellness, private architecture tours, and arrival hospitality shaped around unhurried stays.
          </p>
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
                <h3 className="font-serif text-xl text-[#1C1917] mb-1">{exp.title}</h3>
                <p className="text-sm text-[#7A5C21] font-medium mb-2.5">{exp.subtitle}</p>
                <p className="text-base text-[#1C1917]/75 leading-relaxed">{exp.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
