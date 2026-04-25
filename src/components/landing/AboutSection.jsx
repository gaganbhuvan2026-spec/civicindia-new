import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { TreePine, Users, Mountain, Leaf } from 'lucide-react';

/* Aerial site photo from PDF p.2 */
const AERIAL_IMG = 'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/b7d619f87_generated_9853b137.png';

const stats = [
  { icon: TreePine, value: '36', label: 'Exclusive Plots' },
  { icon: Mountain, value: '4', label: 'Elevated Levels' },
  { icon: Users, value: '10', label: 'Plots Per Avenue' },
  { icon: Leaf, value: '5 Cents+', label: 'Min. Plot Size' },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" style={{ backgroundColor: '#F5F5F0' }}>
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div>
          <p
            style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)', letterSpacing: '0.28em' }}
            className="text-xs uppercase mb-4"
          >
            About Civic India
          </p>
          <h2
            style={{ fontFamily: 'var(--font-playfair)', color: '#1A1A1A' }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5"
          >
            An Exclusive Community<br />
            <em style={{ color: '#3B4D2A' }}>in the Heart of Nature</em>
          </h2>
          <div style={{ backgroundColor: '#B89B3C' }} className="w-14 h-px mb-8 opacity-50" />

          <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-5">
            Established in 2007, Civic India Housing & Infrastructure has been at the forefront of India's construction landscape — with a strong foundation built on trust, innovation, and excellence. Now bringing its legacy to Mangalore, Civic India presents a vision for living that elevates life while respecting the land it stands on.
          </p>
          <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-5">
            Spread across four gently elevated levels, this thoughtfully planned layout provides ample natural light, fresh air, and panoramic views to every plot. Each tree-lined avenue is limited to just 10 plots — ensuring deep privacy, calm, and a sense of belonging.
          </p>
          <p
            style={{ fontFamily: 'var(--font-playfair)', color: '#6B4F2A' }}
            className="text-lg italic"
          >
            "Whether you are building your dream home or investing in tomorrow — this is the perfect balance of community, comfort, and connection."
          </p>
        </div>

        {/* Stats grid + image */}
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <img src={AERIAL_IMG} alt="Civic India aerial community view" className="w-full h-56 object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                style={{ backgroundColor: '#fff', border: '1px solid rgba(59,77,42,0.08)' }}
                className="rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <stat.icon style={{ color: '#3B4D2A' }} className="mx-auto mb-3" size={26} strokeWidth={1.5} />
                <p style={{ fontFamily: 'var(--font-playfair)', color: '#1A1A1A' }} className="text-3xl font-bold mb-1">{stat.value}</p>
                <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(26,26,26,0.48)' }} className="text-xs tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}