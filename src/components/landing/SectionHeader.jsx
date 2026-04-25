import React from 'react';

export default function SectionHeader({ label, title, subtitle, light = false }) {
  return (
    <div className="text-center mb-16">
      {label && (
        <p
          style={{
            fontFamily: 'var(--font-poppins)',
            color: light ? 'rgba(181,155,60,0.85)' : '#B89B3C',
            letterSpacing: '0.28em',
          }}
          className="text-xs uppercase mb-4"
        >
          {label}
        </p>
      )}
      <h2
        style={{
          fontFamily: 'var(--font-playfair)',
          color: light ? '#F5F5F0' : '#1A1A1A',
        }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight"
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontFamily: 'var(--font-poppins)',
            color: light ? 'rgba(245,245,240,0.6)' : 'rgba(26,26,26,0.52)',
          }}
          className="text-base md:text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </p>
      )}
      <div
        style={{ backgroundColor: '#B89B3C' }}
        className="w-14 h-px mx-auto mt-7 opacity-50"
      />
    </div>
  );
}
