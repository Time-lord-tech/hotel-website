import { useEffect, useRef, useState } from 'react';
import { Calendar, Compass, KeyRound, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Suites', href: '#suites' },
  { label: 'Experiences', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Concierge', href: '#explore' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    if (drawerRef.current && !drawerRef.current.open) {
      drawerRef.current.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }
    setDrawerOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#1C1917]/94 backdrop-blur-md border-b border-white/10 shadow-lg'
            : 'bg-gradient-to-b from-[#1C1917]/75 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-serif text-2xl tracking-[0.28em] text-[#F4F1ED] font-semibold inline-flex items-center min-h-[44px]"
          >
            LUXE
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.2em] text-[#F4F1ED]/85 hover:text-[#C9A45C] transition-colors min-h-[44px] inline-flex items-center"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#book"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#C9A45C] text-[#1C1917] text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d9b672] transition-colors"
            >
              Reserve Stay
            </a>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="luxe-mobile-drawer"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-[#F4F1ED] hover:border-[#C9A45C] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="luxe-mobile-drawer"
        ref={drawerRef}
        closedby="any"
        aria-label="Mobile navigation"
        className="luxe-drawer"
        onCancel={closeDrawer}
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="flex flex-col justify-between min-h-full p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <span className="font-serif text-xl tracking-[0.26em] text-[#C9A45C]">LUXE</span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-8 flex flex-col gap-2" aria-label="Mobile directory">
            {[...navLinks, { label: 'Reserve Stay', href: '#book' }].map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                className="flex items-baseline gap-4 py-3 border-b border-white/10 text-2xl font-serif text-[#F4F1ED] hover:text-[#C9A45C] transition-colors"
              >
                <span className="text-xs font-sans tracking-widest text-[#C9A45C]">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="border-t border-white/15 pt-5 text-xs text-white/65 space-y-2">
            <p className="uppercase tracking-[0.2em] text-[#C9A45C]">Direct Reservations</p>
            <p>Best-rate guarantee · Complimentary breakfast · Flexible arrival</p>
          </div>
        </div>
      </dialog>

      <nav className="luxe-handheld-dock" aria-label="Quick booking bar">
        <a href="#suites" className="luxe-dock-link">
          <KeyRound className="w-4 h-4" />
          <span>Suites</span>
        </a>
        <a href="#explore" className="luxe-dock-link">
          <Compass className="w-4 h-4" />
          <span>Concierge</span>
        </a>
        <a href="#book" className="luxe-dock-link luxe-dock-link--cta">
          <Calendar className="w-4 h-4" />
          <span>Reserve</span>
        </a>
      </nav>
    </>
  );
}
