import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md py-3 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container flex justify-between items-center">
        <a href="#" className="text-2xl font-spartan font-bold text-white">
          devriqueoliver<span className="text-primary">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {['home', 'services', 'portfolio', 'contact'].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className="relative text-white transition-colors 
                             after:content-[''] after:absolute after:left-0 after:-bottom-1 
                             after:h-0.5 after:w-0 after:bg-primary after:transition-all 
                             hover:after:w-full hover:text-primary"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 btn-accent"
          >
            <Instagram size={18} />
            <span>Instagram</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary/95 backdrop-blur-md">
          <div className="container py-4">
            <ul className="flex flex-col space-y-4 mb-6">
              {['home', 'services', 'portfolio', 'contact'].map((section) => (
                <li key={section}>
                  <a
                    href={`#${section}`}
                    className="block text-white hover:text-primary transition-colors"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 btn-accent w-full"
            >
              <Instagram size={18} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
