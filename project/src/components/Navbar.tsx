import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-neutral-700'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="border-2 border-white px-3 py-1.5">
            <span className="text-white font-bold text-xl tracking-tight">
              ZOBY CUSTOMS
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection('acasa')}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            Acasă
          </button>
          <button
            onClick={() => scrollToSection('servicii')}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            Servicii
          </button>
          <button
            onClick={() => scrollToSection('galerie')}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            Galerie
          </button>
          <button
            onClick={() => scrollToSection('despre')}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            Despre
          </button>
          <button
            onClick={() => scrollToSection('testimoniale')}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            Testimoniale
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            FAQ
          </button>
        </div>

        <a
          href="https://wa.me/40733562810"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 bg-silver-glow hover:shadow-silver-glow-lg text-black px-4 py-2 rounded-md transition-all duration-300 transform hover:scale-105"
        >
          <Phone size={18} />
          <span className="font-medium">0733 562 810</span>
        </a>
      </div>
    </nav>
  );
}
