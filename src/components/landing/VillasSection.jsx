import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

/* Villa renders from PDF */
const VILLA_IMGS = [
  'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/2f8eaf975_generated_8bc5636d.png',
  'https://media.base44.com/images/public/69e8dc08aa50bddd8882c554/fa87f638c_generated_640295ff.png',
];

const villas = [
  {
    tag: 'Unit 1',
    type: '3 BHK',
    facing: 'West Facing Villa',
    carpet: '1,658 sft',
    builtup: '2,090 sft',
    rooms: ['Living Room 15\'6"×16\'2"', 'Master Bedroom 14\'9"×13\'7"', 'Deck 6\'4"×7\'9"', 'Kitchen 11\'×9\'7"', 'Terrace 19\'3"×15\'8"'],
  },
  {
    tag: 'Unit 2',
    type: '4 BHK',
    facing: 'West Facing Villa',
    carpet: '2,075 sft',
    builtup: '2,600 sft',
    rooms: ['Living Room 20\'×11\'4"', 'Master Bedroom 14\'9"×13\'7"', '3 Bedrooms', 'Kitchen 13\'10"×13\'7"', 'Terrace 15\'×15\''],
  },
  {
    tag: 'Unit 3',
    type: '3 BHK',
    facing: 'East Facing Villa',
    carpet: '1,885 sft',
    builtup: '2,212 sft',
    rooms: ['Living Room 15\'8"×16\'4"', 'Master Bedroom 13\'×13\'7"', 'Deck 4\'3"×9\'9"', 'Kitchen 11\'10"×10\'1"', 'Terrace 18\'10"×12\'9"'],
  },
];

export default function VillasSection() {
  const [active, setActive] = useState(0);

  return (
    <SectionWrapper id="villas" style={{ backgroundColor: '#F5F5F0' }}>
      <SectionHeader
        label="Villa Typology"
        title="Homes of Distinction"
        subtitle="Traditional Mangalore heritage reimagined for refined contemporary living"
      />

      <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          <img
            src={VILLA_IMGS[active % VILLA_IMGS.length]}
            alt="Civic India villa"
            className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        <div>
          <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-5">
            Each villa is designed to maximise natural light, cross-ventilation, and visual connection with surrounding greenery. The architectural language draws from traditional Mangalore heritage — laterite stone facades, clay tile roofs, arched balconies — reimagined for modern comfort.
          </p>
          <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-7">
            With generous plot sizes from 5 cents, every home enjoys private outdoor space, mature trees, and the quiet luxury of a truly low-density neighbourhood.
          </p>
          <div className="flex gap-3">
            {villas.map((v, i) => (
              <button
                key={v.tag}
                onClick={() => setActive(i)}
                style={{
                  backgroundColor: active === i ? '#3B4D2A' : 'transparent',
                  color: active === i ? '#F5F5F0' : '#3B4D2A',
                  border: '1px solid #3B4D2A',
                  fontFamily: 'var(--font-poppins)',
                }}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
              >
                {v.type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {villas.map((villa, i) => (
          <motion.div
            key={villa.tag}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.14, duration: 0.6 }}
            onClick={() => setActive(i)}
            style={{
              backgroundColor: '#fff',
              border: `1px solid ${active === i ? '#3B4D2A' : 'rgba(59,77,42,0.08)'}`,
              cursor: 'pointer',
            }}
            className="rounded-2xl p-7 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span style={{ color: 'rgba(59,77,42,0.5)', fontFamily: 'var(--font-poppins)' }} className="text-xs tracking-wider uppercase">{villa.tag}</span>
              <span style={{ backgroundColor: 'rgba(59,77,42,0.1)', color: '#3B4D2A', fontFamily: 'var(--font-poppins)' }} className="px-3 py-1 text-xs font-semibold rounded-full">{villa.type}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-playfair)', color: '#1A1A1A' }} className="text-xl font-bold mb-1">{villa.facing}</h3>
            <p style={{ color: '#B89B3C', fontFamily: 'var(--font-poppins)' }} className="text-xs mb-5">{villa.facing.includes('West') ? 'West Facing' : 'East Facing'}</p>
            <div className="flex gap-6 mb-5 pb-5" style={{ borderBottom: '1px solid rgba(59,77,42,0.07)' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(26,26,26,0.4)' }} className="text-xs mb-0.5">Carpet Area</p>
                <p style={{ fontFamily: 'var(--font-poppins)', color: '#1A1A1A' }} className="text-sm font-semibold">{villa.carpet}</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(26,26,26,0.4)' }} className="text-xs mb-0.5">Built-up Area</p>
                <p style={{ fontFamily: 'var(--font-poppins)', color: '#1A1A1A' }} className="text-sm font-semibold">{villa.builtup}</p>
              </div>
            </div>
            <ul className="space-y-1.5">
              {villa.rooms.map((r) => (
                <li key={r} style={{ color: 'rgba(26,26,26,0.55)', fontFamily: 'var(--font-poppins)' }} className="text-xs flex items-center gap-2">
                  <span style={{ backgroundColor: '#B89B3C' }} className="w-1.5 h-1.5 rounded-full flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
