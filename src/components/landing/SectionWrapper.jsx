import React from 'react';
import { motion } from 'framer-motion';

export default function SectionWrapper({ children, id, className = '', style = {} }) {
  return (
    <section id={id} className={className} style={style}>
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28"
      >
        {children}
      </motion.div>
    </section>
  );
}
