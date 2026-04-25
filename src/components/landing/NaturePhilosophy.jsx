import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

/* Use the entrance gate image from PDF — lush trees framing the gate */
const GATE_IMG = 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b7e3bbcfd_generated_7103574c.png';

export default function NaturePhilosophy() {
  return (
    <SectionWrapper id="philosophy" style={{ backgroundColor: '#1F2A1A' }}>
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="relative overflow-hidden rounded-3xl shadow-2xl"
        >
          <img
            src={GATE_IMG}
            alt="Nature preserved at Civic India"
            className="w-full h-[520px] object-cover hover:scale-105 transition-transform duration-700"
          />
          <div style={{ background: 'linear-gradient(to top, rgba(31,42,26,0.65), transparent)' }} className="absolute inset-0" />
          {/* Badge */}
          <div
            style={{ backgroundColor: 'rgba(181,155,60,0.12)', border: '1px solid rgba(181,155,60,0.3)' }}
            className="absolute bottom-8 left-8 px-5 py-3 rounded-xl backdrop-blur-sm"
          >
            <p style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)' }} className="text-xs tracking-widest uppercase mb-0.5">Civic India Promise</p>
            <p style={{ color: '#F5F5F0', fontFamily: 'var(--font-playfair)' }} className="text-lg font-semibold">Zero Unnecessary Deforestation</p>
          </div>
        </motion.div>

        {/* Text */}
        <div>
          <p
            style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)', letterSpacing: '0.28em' }}
            className="text-xs uppercase mb-4"
          >
            Our Philosophy
          </p>
          <h2
            style={{ fontFamily: 'var(--font-playfair)', color: '#F5F5F0' }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5"
          >
            Development That<br />
            <em style={{ color: '#B89B3C' }}>Honours the Earth</em>
          </h2>
          <div style={{ backgroundColor: '#B89B3C' }} className="w-14 h-px mb-8 opacity-40" />

          <p style={{ color: 'rgba(245,245,240,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-5">
            In a world where development often comes at the cost of nature, Civic India takes a deliberate, different path. Every conventional development clears land, removes trees, and disrupts ecosystems. We chose not to.
          </p>
          <p style={{ color: 'rgba(245,245,240,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-5">
            Every tree that stood on this land has been studied and respected. Every pathway has been designed around existing greenery. We did not clear forests to build — we built around them, carefully, intentionally, and with deep reverence for the natural world.
          </p>
          <p style={{ color: 'rgba(245,245,240,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-9">
            This is our commitment to future generations: that the land we hand over will be greener, richer, and more alive than when we found it.
          </p>

          {/* Three pillars */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Protect', sub: 'Existing trees & habitat' },
              { label: 'Preserve', sub: 'Natural ecosystems' },
              { label: 'Prosper', sub: 'Future generations' },
            ].map((p) => (
              <div key={p.label} style={{ border: '1px solid rgba(181,155,60,0.2)' }} className="rounded-xl p-4 text-center">
                <p style={{ color: '#B89B3C', fontFamily: 'var(--font-playfair)' }} className="text-lg font-bold mb-1">{p.label}</p>
                <p style={{ color: 'rgba(245,245,240,0.42)', fontFamily: 'var(--font-poppins)' }} className="text-xs">{p.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
