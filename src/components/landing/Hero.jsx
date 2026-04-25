import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/* Hero uses the lush masterplan aerial from the PDF brochure */
const HERO_IMG = 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/0896c8198_generated_9215254e.png';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">

      {/* Slow Ken-Burns background */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img src={HERO_IMG} alt="Lush tropical canopy" className="w-full h-full object-cover" />
      </motion.div>

      {/* Gradient overlay — forest to transparent */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(31,42,26,0.65) 0%, rgba(31,42,26,0.45) 45%, rgba(26,26,26,0.78) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)', letterSpacing: '0.32em' }}
          className="text-xs uppercase mb-5"
        >
          Civic India · Housing & Infrastructure
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.7 }}
          style={{ color: '#F5F5F0', fontFamily: 'var(--font-playfair)' }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-5"
        >
          Civic India
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1 }}
          style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(245,245,240,0.88)' }}
          className="text-xl md:text-2xl lg:text-3xl mb-7"
        >
          Where Nature Meets{' '}
          <em style={{ color: '#B89B3C' }}>Refined</em> Living
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          style={{ color: 'rgba(245,245,240,0.55)', fontFamily: 'var(--font-poppins)' }}
          className="text-sm md:text-base max-w-lg leading-relaxed mb-10"
        >
          Built without harming a single tree. 36 exclusive plots in Kulshekar, Mangalore —
          where every decision begins and ends with respect for Mother Earth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#about"
            style={{ backgroundColor: '#3B4D2A', color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }}
            className="px-9 py-3.5 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 hover:brightness-110"
          >
            Discover the Vision
          </a>
          <a
            href="#contact"
            style={{ border: '1px solid #B89B3C', color: '#B89B3C', fontFamily: 'var(--font-poppins)' }}
            className="px-9 py-3.5 text-sm font-medium rounded-full transition-all duration-300 hover:bg-gold hover:text-forest"
          >
            Book a Visit
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8 }}
          className="absolute bottom-10"
        >
          <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
            <ChevronDown style={{ color: 'rgba(245,245,240,0.35)' }} size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
