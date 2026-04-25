import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';
import { School, Building2, Plane, Train, MapPin, Bus } from 'lucide-react';

const proximity = [
  { icon: School,    label: 'St. Joseph English Medium High School', distance: '1.3 km' },
  { icon: School,    label: 'Sacred Heart Higher Primary School',    distance: '1.4 km' },
  { icon: School,    label: 'Cambridge School',                      distance: '3.0 km' },
  { icon: Building2, label: 'All Hospitals',                        distance: '15–20 min' },
  { icon: Plane,     label: 'Mangalore International Airport',      distance: '14 km' },
  { icon: Train,     label: 'Mangalore Junction Railway',           distance: '5.8 km' },
  { icon: Bus,       label: 'KSRTC Bus Stop',                       distance: '6.8 km' },
  { icon: MapPin,    label: 'Nanthoor Junction',                    distance: '3.8 km' },
  { icon: MapPin,    label: 'KPT Junction',                         distance: '5.1 km' },
];

export default function LocationSection() {
  return (
    <SectionWrapper id="location" style={{ backgroundColor: '#F5F5F0' }}>
      <SectionHeader
        label="Location"
        title="Peaceful Yet Connected"
        subtitle="Kulshekar, Mangalore — the calm of the outskirts with the convenience of the city"
      />

      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <p style={{ color: 'rgba(26,26,26,0.62)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-8">
            Located in the tranquil bylanes of Kulshekar, Civic India offers the best of both worlds — the quiet of the city's green outskirts combined with effortless urban connectivity. Schools, hospitals, banks, and transport links are all within a 1–2 km radius.
          </p>
          <div className="space-y-3">
            {proximity.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                style={{ backgroundColor: '#fff', border: '1px solid rgba(59,77,42,0.07)' }}
                className="flex items-center gap-4 rounded-xl px-5 py-3.5"
              >
                <item.icon style={{ color: '#3B4D2A' }} size={17} strokeWidth={1.5} className="flex-shrink-0" />
                <span style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(26,26,26,0.68)' }} className="text-sm flex-1">{item.label}</span>
                <span style={{ fontFamily: 'var(--font-poppins)', color: '#3B4D2A', fontWeight: 600 }} className="text-sm">{item.distance}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="rounded-3xl overflow-hidden shadow-2xl sticky top-28"
          style={{ border: '1px solid rgba(59,77,42,0.1)' }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15556.3!2d74.869!3d12.889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35b00534d1c47%3A0x7db9f5a7fd0a5e04!2sKulshekar%2C+Mangaluru%2C+Karnataka!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="480"
            style={{ border: 0, display: 'block' }}
            allowFullScreen=""
            loading="lazy"
            title="Civic India Location — Kulshekar, Mangalore"
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
