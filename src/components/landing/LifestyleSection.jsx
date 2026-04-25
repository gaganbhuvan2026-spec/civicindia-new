import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

/* Images from generated assets */
const LIFE1 = 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b692422a4_generated_8fd4e056.png';
const LIFE2 = 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/fa87f638c_generated_640295ff.png';

export default function LifestyleSection() {
  return (
    <SectionWrapper id="lifestyle" style={{ backgroundColor: '#F5F5F0' }}>
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p
            style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)', letterSpacing: '0.28em' }}
            className="text-xs uppercase mb-4"
          >
            The Lifestyle
          </p>
          <h2
            style={{ fontFamily: 'var(--font-playfair)', color: '#1A1A1A' }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5"
          >
            A Limited Collection,<br />
            <em style={{ color: '#3B4D2A' }}>An Unlimited Lifestyle</em>
          </h2>
          <div style={{ backgroundColor: '#B89B3C' }} className="w-14 h-px mb-8 opacity-50" />

          <div className="space-y-5">
            <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed">
              Imagine mornings that begin with birdsong, not traffic. Where your first breath of the day carries the fragrance of wet earth and blooming jasmine. Where evenings are lit not by neon signs, but by the warm golden glow of sunset through swaying palms.
            </p>
            <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed">
              At Civic India, life slows down just enough for you to notice what truly matters — a child's laughter in the park, a neighbour's wave from the garden, the simple joy of walking barefoot on your own plot of earth.
            </p>
            <blockquote
              style={{ borderLeft: '3px solid #B89B3C', color: '#6B4F2A', fontFamily: 'var(--font-playfair)' }}
              className="pl-5 text-lg italic"
            >
              "This is not just where you live. This is where life feels real."
            </blockquote>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {[LIFE1, LIFE2].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <img src={src} alt="Civic India lifestyle" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}