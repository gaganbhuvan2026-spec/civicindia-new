import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';
import { Leaf, Zap, Droplets, Shield, TreePine, Sun, Waves, Home, Car, Footprints } from 'lucide-react';

const highlights = [
  { icon: Leaf, title: 'Nature Friendly', desc: 'Built around existing trees, no unnecessary deforestation' },
  { icon: Zap, title: 'Underground Electric', desc: 'Clean streetscapes — all cables run underground' },
  { icon: Droplets, title: 'Rainwater Harvesting', desc: 'Sustainable on-site water management' },
  { icon: Shield, title: '24×7 Security', desc: 'Gated community with round-the-clock surveillance' },
  { icon: TreePine, title: 'Street Side Plants', desc: 'Every avenue lined with curated street trees' },
  { icon: Sun, title: 'Street Lighting', desc: 'Well-lit pathways for safety and ambience' },
  { icon: Waves, title: 'Sewage Treatment Plant', desc: 'On-site STP for eco-friendly waste processing' },
  { icon: Home, title: 'Wide Roads', desc: '40 ft main road · 30 ft internal roads' },
  { icon: Car, title: 'Easy Finance', desc: 'Bank loan facilities with easy instalments' },
  { icon: Footprints, title: 'Wide Footpaths', desc: 'Pedestrian-friendly paths with green edges' },
];

export default function HighlightsSection() {
  return (
    <SectionWrapper id="highlights" style={{ backgroundColor: '#F5F5F0' }}>
      <SectionHeader
        label="Project Highlights"
        title="Thoughtfully Designed"
        subtitle="Every detail crafted for sustainable, premium living"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {highlights.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            style={{ backgroundColor: '#fff', border: '1px solid rgba(59,77,42,0.07)' }}
            className="group rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <div
              style={{ backgroundColor: 'rgba(59,77,42,0.07)' }}
              className="w-13 h-13 w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center group-hover:bg-olive/15 transition-colors duration-300"
            >
              <item.icon style={{ color: '#3B4D2A' }} size={22} strokeWidth={1.5} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-playfair)', color: '#1A1A1A' }} className="text-sm font-semibold mb-1.5">{item.title}</h3>
            <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(26,26,26,0.48)' }} className="text-xs leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}