import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Villas', href: '#villas' },
  { label: 'Community', href: '#community' },
  { label: 'Location', href: '#location' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={scrolled ? { backgroundColor: '#1F2A1A', boxShadow: '0 2px 20px rgba(31,42,26,0.18)' } : {}}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#" className="flex flex-col leading-none">
            <span
              style={{ color: '#F5F5F0', fontFamily: 'var(--font-playfair)' }}
              className="text-2xl font-bold tracking-tight"
            >
              Civic India
            </span>
            <span
              style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)' }}
              className="text-[10px] tracking-[0.25em] uppercase mt-0.5"
            >
              Housing & Infrastructure
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{ fontFamily: 'var(--font-poppins)', color: '#F5F5F0' }}
                className="text-sm font-medium tracking-wide transition-all duration-300 relative group opacity-75 hover:opacity-100"
              >
                {link.label}
                <span
                  style={{ backgroundColor: '#B89B3C' }}
                  className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            style={{
              border: '1px solid #B89B3C',
              color: '#B89B3C',
              fontFamily: 'var(--font-poppins)',
            }}
            className="hidden lg:inline-flex items-center px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 hover:bg-gold hover:text-forest"
          >
            Enquire Now
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ color: '#F5F5F0' }}
            className="lg:hidden p-2 transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ backgroundColor: '#1F2A1A', borderTop: '1px solid rgba(181,155,60,0.15)' }}
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }}
                  className="block text-base opacity-80 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                style={{ backgroundColor: '#3B4D2A', color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }}
                className="block text-center py-3 rounded-full font-medium mt-4"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
