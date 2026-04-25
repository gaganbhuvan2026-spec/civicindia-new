import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';
import { Droplets, Leaf, Recycle, TreePine } from 'lucide-react';

const pillars = [
  {
    icon: Droplets,
    title: 'Water Conservation',
    desc: 'Rainwater harvesting systems and corporation water supply ensure responsible water management throughout the community.',
  },
  {
    icon: Recycle,
    title: 'Waste Management',
    desc: 'An on-site Sewage Treatment Plant processes waste eco-responsibly, protecting both the land and the local water table.',
  },
  {
    icon: TreePine,
    title: 'Tree Preservation',
    desc: 'Existing trees are preserved and integrated into the layout — the design works around nature, not against it.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Planning',
    desc: 'Underground utilities, green pathways, open spaces, and minimal land disturbance — sustainability is at the core.',
  },
];

export default function SustainabilitySection() {
  return (
    <SectionWrapper id="sustainability" style={{ backgroundColor: '#3B4D2A' }}>
      <SectionHeader
        label="Sustainability"
        title="Our Promise to the Planet"
        subtitle="Every decision at Civic India is guided by environmental responsibility"
        light
      />

      <div className="grid md:grid-cols-2 gap-7">
        {pillars.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            style={{ backgroundColor: 'rgba(245,245,240,0.06)', border: '1px solid rgba(245,245,240,0.1)' }}
            className="flex gap-6 rounded-2xl p-8 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
          >
            <div
              style={{ backgroundColor: 'rgba(181,155,60,0.15)', border: '1px solid rgba(181,155,60,0.2)' }}
              className="w-14 h-14 flex-shrink-0 rounded-xl flex items-center justify-center"
            >
              <item.icon style={{ color: '#B89B3C' }} size={24} strokeWidth={1.5} />
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-playfair)', color: '#F5F5F0' }} className="text-lg font-semibold mb-2">{item.title}</h3>
              <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.55)' }} className="text-sm leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
