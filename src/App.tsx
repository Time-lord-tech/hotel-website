import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Star, Search, Image as ImageIcon, Loader2, Menu, Facebook, Instagram, Twitter } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';

function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col overflow-hidden bg-[#E8E6E1]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Hotel Exterior" 
          className="w-full h-full object-cover object-bottom"
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlay to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#E8E6E1]/80 via-transparent to-black/60"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col px-6 md:px-12 pt-32 pb-12 max-w-[1600px] mx-auto w-full">
        
        <div className="flex flex-col lg:flex-row justify-between items-start flex-1 mt-12">
          {/* Left Text */}
          <div className="text-[#2C2825] max-w-xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-7xl md:text-8xl lg:text-[110px] font-serif leading-[0.9] tracking-tighter mb-6"
            >
              THE<br/>PERFECT<br/>STAY<span className="text-4xl align-top">®</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl font-sans font-light tracking-wide mb-10 flex items-center gap-4"
            >
              <span className="w-8 h-px bg-[#2C2825]"></span>
              We craft custom experiences
              <span className="w-8 h-px bg-[#2C2825]"></span>
            </motion.p>
            <motion.a 
              href="tel:+15551234567"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-[#2C2825] text-white px-10 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#D4AF37] transition-all duration-300 rounded-full inline-block"
            >
              START
            </motion.a>
          </div>

          {/* Right Floating Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/95 backdrop-blur-sm rounded-[2rem] p-8 max-w-md w-full mt-12 lg:mt-0 shadow-2xl relative"
          >
            <div className="flex gap-2 mb-8">
              <span className="px-4 py-1.5 rounded-full border border-gray-200 text-xs uppercase tracking-wider">Interior</span>
              <span className="px-4 py-1.5 rounded-full border border-gray-200 text-xs uppercase tracking-wider">Design</span>
              <span className="px-4 py-1.5 rounded-full bg-[#2C2825] text-white text-xs uppercase tracking-wider">3D</span>
            </div>
            
            <h3 className="text-3xl font-serif mb-4 text-[#2C2825]">Unique design &<br/>ergonomics</h3>
            <p className="text-sm text-gray-500 mb-8">From blueprints to renders.</p>
            
            <div className="absolute right-[-2rem] top-1/2 transform -translate-y-1/2 bg-[#EAE7E0] p-4 rounded-2xl shadow-lg border border-white">
              <p className="text-[10px] font-bold uppercase tracking-widest text-center mb-2">Roomtour</p>
              <div className="relative w-32 h-24 rounded-lg overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=400&auto=format&fit=crop" alt="Room Tour" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                  <div className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <div className="w-0 h-0 border-t-4 border-t-transparent border-l-6 border-l-[#2C2825] border-b-4 border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto pt-24 grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {/* Bottom Left Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-[#9A7B66] rounded-[2rem] p-8 text-white relative overflow-hidden h-48 flex flex-col justify-between"
          >
            <h3 className="text-2xl font-serif max-w-[200px] relative z-10">We use best<br/>materials!</h3>
            <p className="text-xs opacity-80 max-w-[150px] relative z-10">Working with verified suppliers.</p>
            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=400&auto=format&fit=crop" alt="Materials" className="absolute right-0 bottom-0 w-40 h-40 object-cover rounded-tl-full opacity-80 mix-blend-luminosity" referrerPolicy="no-referrer" />
          </motion.div>

          {/* Bottom Middle Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col items-center justify-end text-white pb-4"
          >
            <div className="flex -space-x-4 mb-4">
              <img src="https://i.pravatar.cc/100?img=32" alt="Customer" className="w-12 h-12 rounded-full border-2 border-white" />
              <img src="https://i.pravatar.cc/100?img=47" alt="Customer" className="w-12 h-12 rounded-full border-2 border-white" />
            </div>
            <p className="text-4xl font-serif italic">12m<span className="text-2xl">+</span></p>
            <p className="text-xs uppercase tracking-widest opacity-80">Customers</p>
          </motion.div>

          {/* Bottom Right Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white pb-4"
          >
            <h3 className="text-2xl font-sans font-light tracking-wide mb-6 max-w-xs uppercase">We can combine nature & home comfort</h3>
            <a href="#services" className="text-xs uppercase tracking-widest border-b border-white pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">Learn More</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Custom Suites", desc: "Tailored to your exact preferences.", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop" },
    { title: "Private Dining", desc: "Michelin-star chefs at your service.", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop" },
    { title: "Spa & Wellness", desc: "Rejuvenate your body and mind.", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop" },
    { title: "Concierge", desc: "24/7 dedicated assistance.", img: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif mb-4">Our Premium Services</h2>
        <div className="w-16 h-px bg-[#D4AF37] mx-auto"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <div key={i} className="bg-white shadow-sm border border-black/5 hover:shadow-md transition-shadow overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8">
              <h3 className="text-xl font-serif mb-3">{s.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="py-20 bg-[#2C2825] text-white text-center px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center items-center gap-2 mb-6">
          {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]" />)}
        </div>
        <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
          "The most breathtaking experience we've ever had. Truly a 5-star masterpiece."
        </h2>
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-4">
            <a href="https://maps.google.com/?q=Luxury+Hotel" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity" title="View on Google Maps">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-10 h-10 bg-white rounded-full p-2" />
            </a>
            <div className="text-left">
              <p className="font-semibold text-sm">Sarah Jenkins</p>
              <p className="text-xs opacity-70">Google Local Guide • 12 reviews</p>
            </div>
          </div>
          <a href="https://maps.google.com/?q=Luxury+Hotel" target="_blank" rel="noreferrer" className="mt-4 text-[#D4AF37] text-sm uppercase tracking-widest hover:underline flex items-center gap-2">
            <MapPin className="w-4 h-4" /> View Location on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [roomType, setRoomType] = useState('Deluxe Ocean View');
  const [booked, setBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    setTimeout(() => setBooked(false), 3000);
  };

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto" id="book">
      <div className="bg-white p-8 md:p-12 shadow-lg border border-black/5 rounded-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif mb-4">Reserve Your Stay</h2>
          <div className="w-16 h-px bg-[#D4AF37] mx-auto"></div>
        </div>
        
        <form onSubmit={handleBook} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="flex flex-col">
            <label className="text-xs uppercase tracking-widest opacity-70 mb-2">Check-in</label>
            <input 
              type="date" 
              required 
              value={checkIn} 
              onChange={e => setCheckIn(e.target.value)} 
              className="border border-gray-300 p-3 focus:outline-none focus:border-[#D4AF37] bg-white" 
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs uppercase tracking-widest opacity-70 mb-2">Check-out</label>
            <input 
              type="date" 
              required 
              value={checkOut} 
              onChange={e => setCheckOut(e.target.value)} 
              className="border border-gray-300 p-3 focus:outline-none focus:border-[#D4AF37] bg-white" 
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs uppercase tracking-widest opacity-70 mb-2">Guests</label>
            <input 
              type="number" 
              min="1" 
              required 
              value={guests} 
              onChange={e => setGuests(e.target.value)} 
              className="border border-gray-300 p-3 focus:outline-none focus:border-[#D4AF37] bg-white" 
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs uppercase tracking-widest opacity-70 mb-2">Room Type</label>
            <select 
              value={roomType} 
              onChange={e => setRoomType(e.target.value)} 
              className="border border-gray-300 p-3 focus:outline-none focus:border-[#D4AF37] bg-white"
            >
              <option>Standard Room</option>
              <option>Deluxe Ocean View</option>
              <option>Premium Suite</option>
              <option>Presidential Penthouse</option>
            </select>
          </div>
          <div className="lg:col-span-4 flex justify-center mt-4">
            <a 
              href="tel:+15551234567"
              className="bg-[#2C2825] text-white px-12 py-4 uppercase tracking-widest text-sm hover:bg-[#D4AF37] transition-colors w-full md:w-auto text-center block"
            >
              Call +1 (555) 123-4567 to Book
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}

function LocalExplorer() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultText, setResultText] = useState('');
  const [places, setPlaces] = useState<any[]>([]);
  const [error, setError] = useState('');

  const searchLocal = async () => {
    if (!query) return;
    setLoading(true);
    setError('');
    setResultText('');
    setPlaces([]);

    try {
      const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
      const ai = new GoogleGenAI({ apiKey: apiKey as string });

      let lat = 40.7644;
      let lng = -73.9752;

      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
        });
        lat = pos.coords.latitude;
        lng = pos.coords.longitude;
      } catch (e) {
        console.log("Using default location for Maps grounding");
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: query,
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: lat,
                longitude: lng
              }
            }
          }
        }
      });

      setResultText(response.text || '');
      
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const extractedPlaces = chunks
          .filter((chunk: any) => chunk.maps?.uri)
          .map((chunk: any) => ({
            title: chunk.maps.title || 'View on Google Maps',
            uri: chunk.maps.uri
          }));
        setPlaces(extractedPlaces);
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to search local area');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-6 bg-[#F4F1ED]" id="explore">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <MapPin className="w-8 h-8 mx-auto mb-4 text-[#D4AF37]" />
          <h2 className="text-4xl font-serif mb-4">Explore The Area</h2>
          <p className="opacity-70">Discover the best dining, shopping, and attractions near our hotel.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <input 
            type="text" 
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="e.g., Best fine dining Italian restaurants nearby..."
            className="flex-1 border border-gray-300 p-4 rounded-none focus:outline-none focus:border-[#D4AF37] bg-white"
          />
          <button 
            onClick={searchLocal}
            disabled={loading || !query}
            className="bg-[#2C2825] text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-[#D4AF37] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Search
          </button>
        </div>

        {error && <p className="text-red-500 text-center mb-8">{error}</p>}

        {(resultText || places.length > 0) && (
          <div className="bg-white p-8 shadow-sm border border-black/5">
            {resultText && (
              <div className="prose prose-stone max-w-none mb-8">
                <Markdown>{resultText}</Markdown>
              </div>
            )}
            
            {places.length > 0 && (
              <div>
                <h4 className="font-serif text-lg mb-4 border-t pt-6">Locations on Google Maps:</h4>
                <ul className="space-y-3">
                  {places.map((place, idx) => (
                    <li key={idx}>
                      <a 
                        href={place.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 text-[#D4AF37] hover:underline"
                      >
                        <MapPin className="w-4 h-4" />
                        {place.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F1ED] font-sans text-[#2C2825]">
      <nav className="absolute top-0 left-0 w-full z-50 p-6 flex justify-between items-center text-white">
        <div className="text-2xl font-serif tracking-widest">LUXE</div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Services</a>
          <a href="#book" className="hover:text-[#D4AF37] transition-colors">Book</a>
          <a href="#explore" className="hover:text-[#D4AF37] transition-colors">Explore</a>
        </div>
        <button className="md:hidden"><Menu /></button>
      </nav>

      <Hero />
      <Services />
      <Reviews />
      <BookingSection />
      <LocalExplorer />
      
      <footer className="bg-[#1A1816] text-white/50 py-12 px-6 text-center text-sm">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="text-2xl font-serif tracking-widest text-white">LUXE</div>
          <div className="flex gap-6">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37] transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37] transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37] transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
        <p>&copy; 2026 Luxe Hotels & Resorts. All rights reserved.</p>
      </footer>
    </div>
  );
}
