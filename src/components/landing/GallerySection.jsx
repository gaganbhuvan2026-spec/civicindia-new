import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  { src: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/0896c8198_generated_9215254e.png', label: 'Forest Canopy' },
  { src: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/fa87f638c_generated_640295ff.png', label: 'Tree-Lined Avenues' },
  { src: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b7e3bbcfd_generated_7103574c.png', label: 'Natural Garden' },
  { src: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b7d619f87_generated_9853b137.png', label: 'Community Aerial' },
  { src: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b692422a4_generated_8fd4e056.png', label: 'Morning Serenity' },
  { src: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/2f8eaf975_generated_8bc5636d.png', label: 'Villa Design' },
];

export default function GallerySection() {
  const [selected, setSelected] = useState(null);

  return (
    <SectionWrapper id="gallery" style={{ backgroundColor: '#1F2A1A' }}>
      <SectionHeader
        label="Gallery"
        title="A Glimpse of Civic India"
        subtitle="Visual stories from the heart of the community"
        light
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-[4/3]"
            onClick={() => setSelected(img)}
          >
            <img
              src={img.src}
              alt={img.label}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div
              style={{ background: 'linear-gradient(to top, rgba(31,42,26,0.8), transparent)' }}
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5"
            >
              <p style={{ color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }} className="text-sm font-medium">{img.label}</p>
              <ZoomIn style={{ color: '#B89B3C' }} size={18} />
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ backgroundColor: 'rgba(26,26,26,0.95)' }}
            className="fixed inset-0 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <button
              style={{ color: 'rgba(245,245,240,0.5)' }}
              className="absolute top-6 right-6 hover:text-cream transition-colors"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              src={selected.src}
              alt={selected.label}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
