import { useState } from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import SuitesSection from './components/sections/SuitesSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ReviewsSection from './components/sections/ReviewsSection';
import BookingSection from './components/sections/BookingSection';
import ConciergeGuide from './components/sections/ConciergeGuide';
import Footer from './components/sections/Footer';
import { suitesData } from './data/hotelData';

export default function App() {
  const [selectedSuite, setSelectedSuite] = useState(suitesData[1].name);

  return (
    <div className="min-h-screen bg-[#F4F1ED] text-[#1C1917] font-sans">
      <Navbar />
      <main>
        <Hero />
        <SuitesSection onSelectSuite={setSelectedSuite} />
        <ExperienceSection />
        <ReviewsSection />
        <BookingSection
          selectedSuite={selectedSuite}
          onSelectSuite={setSelectedSuite}
        />
        <ConciergeGuide />
      </main>
      <Footer />
    </div>
  );
}
