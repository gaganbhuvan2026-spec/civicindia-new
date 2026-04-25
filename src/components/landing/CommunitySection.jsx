import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const amenities = [
  {
    title: 'The Clubhouse',
    desc: 'Perched at the highest point of the layout, the Civic India Clubhouse is your space to unwind, celebrate, and belong — surrounded by lush greenery.',
    img: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/bdd56932c_generated_image.png',
  },
  {
    title: 'Swimming Pool',
    desc: 'A serene, landscaped poolside setting perfect for relaxation, fitness, or family time in a nature-framed environment.',
    img: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/866516f4a_generated_image.png',
  },
  {
    title: 'Natural Tree Park',
    desc: 'A beautifully preserved tree park with shaded pathways, open lawn, and peaceful seating — the living green heart of the community.',
    img: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/c7eada5b8_generated_image.png',
  },
  {
    title: "Children's Play Area",
    desc: 'A dedicated, safe play zone nestled within the community greenery, designed for young explorers to thrive and play freely.',
    img: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/19c9b62f9_generated_image.png',
  },
  {
    title: 'Gymnasium',
    desc: 'A well-equipped fitness centre for all levels, helping residents stay active and energised every day.',
    img: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/aca88e190_generated_image.png',
  },
  {
    title: 'Mini Hall',
    desc: 'An elegant multi-purpose space for family celebrations, festive gatherings, and community events that bring neighbours together.',
    img: 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/a6fc84fec_generated_image.png',
  },
];

export default function CommunitySection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <SectionWrapper id="community" style={{ backgroundColor: '#1F2A1A' }}>
      <SectionHeader
        label="Community & Amenities"
        title="Where Life Comes Together"
        subtitle="Shared spaces that nurture connection, wellness, and togetherness"
        light
      />

      {/* Featured large image */}
      <div className="grid lg:grid-cols-2 gap-10 mb-10">
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
          style={{ border: '1px solid rgba(181,155,60,0.18)' }}
        >
          <img
            src={amenities[activeIdx].img}
            alt={amenities[activeIdx].title}
            className="w-full h-80 object-cover"
          />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx + '-text'}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-center"
          >
            <p
              style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)', letterSpacing: '0.28em' }}
              className="text-xs uppercase mb-3"
            >
              Amenity 0{activeIdx + 1}
            </p>
            <h3
              style={{ fontFamily: 'var(--font-playfair)', color: '#F5F5F0' }}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              {amenities[activeIdx].title}
            </h3>
            <div style={{ backgroundColor: '#B89B3C' }} className="w-12 h-px mb-5 opacity-50" />
            <p
              style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.6)' }}
              className="text-base leading-relaxed"
            >
              {amenities[activeIdx].desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnail grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {amenities.map((item, i) => (
          <motion.button
            key={item.title}
            onClick={() => setActiveIdx(i)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className="relative rounded-xl overflow-hidden aspect-square group"
            style={{
              border: activeIdx === i
                ? '2px solid #B89B3C'
                : '2px solid rgba(245,245,240,0.08)',
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {/* Overlay */}
            <div
              className="absolute inset-0 flex items-end p-2 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(to top, rgba(31,42,26,0.85), transparent)',
                opacity: activeIdx === i ? 1 : 0,
              }}
            >
              <p
                style={{ fontFamily: 'var(--font-poppins)', color: '#F5F5F0' }}
                className="text-[10px] font-medium leading-tight"
              >
                {item.title}
              </p>
            </div>
            {/* Always visible dim overlay on inactive */}
            {activeIdx !== i && (
              <div
                className="absolute inset-0 group-hover:opacity-0 transition-opacity duration-300"
                style={{ backgroundColor: 'rgba(31,42,26,0.4)' }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </SectionWrapper>
  );
}
