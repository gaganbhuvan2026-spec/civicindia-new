import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

/* Actual masterplan render from PDF page 4 & 5 */
const MASTER_BIRD = 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b7d619f87_generated_9853b137.png';

export default function MasterPlanSection() {
  return (
    <SectionWrapper id="masterplan" style={{ backgroundColor: '#1F2A1A' }}>
      <SectionHeader
        label="Master Plan"
        title="The Layout"
        subtitle="36 plots across four natural levels — each avenue lined with trees, limited to 10 plots"
        light
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85 }}
        className="rounded-3xl overflow-hidden shadow-2xl"
        style={{ border: '1px solid rgba(181,155,60,0.18)' }}
      >
        <img
          src={MASTER_BIRD}
          alt="Civic India Master Plan — bird's eye layout"
          className="w-full h-auto"
        />
      </motion.div>

      {/* Key facts — no percentages */}
      <div className="grid sm:grid-cols-4 gap-6 mt-14">
        {[
          { value: '36', label: 'Total Plots' },
          { value: '4', label: 'Layout Levels' },
          { value: '10', label: 'Plots / Avenue' },
          { value: '5 Cents+', label: 'Minimum Plot Size' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            style={{ border: '1px solid rgba(181,155,60,0.18)', borderRadius: '1rem' }}
            className="text-center py-7 px-4"
          >
            <p style={{ fontFamily: 'var(--font-playfair)', color: '#B89B3C' }} className="text-3xl md:text-4xl font-bold">{s.value}</p>
            <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.5)' }} className="text-sm mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
