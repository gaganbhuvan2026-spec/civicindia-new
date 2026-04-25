import React from 'react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Master Plan', href: '#masterplan' },
  { label: 'Villas', href: '#villas' },
  { label: 'Community', href: '#community' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Location', href: '#location' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A1A1A', borderTop: '1px solid rgba(59,77,42,0.3)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-12 pb-12" style={{ borderBottom: '1px solid rgba(245,245,240,0.07)' }}>

          {/* Brand */}
          <div>
            <p style={{ fontFamily: 'var(--font-playfair)', color: '#F5F5F0' }} className="text-2xl font-bold mb-1">Civic India</p>
            <p style={{ fontFamily: 'var(--font-poppins)', color: '#B89B3C', letterSpacing: '0.2em' }} className="text-xs uppercase tracking-widest mb-3">Housing & Infrastructure</p>
            <p style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(245,245,240,0.4)' }} className="italic text-sm">Thinking beyond business</p>
            <div className="mt-5 flex items-center gap-2">
              <div style={{ backgroundColor: '#3B4D2A' }} className="w-2 h-2 rounded-full" />
              <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.3)' }} className="text-xs">Established 2007 · Bengaluru & Mangalore</p>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.45)' }}
                className="text-sm hover:text-cream transition-colors py-0.5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact snippet */}
          <div>
            <p style={{ fontFamily: 'var(--font-poppins)', color: '#B89B3C', letterSpacing: '0.2em' }} className="text-xs uppercase mb-4">Contact</p>
            <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.6)' }} className="text-sm mb-2">9035200355 / 9035200356</p>
            <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.6)' }} className="text-sm mb-2">info@civicindia.com</p>
            <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.6)' }} className="text-sm">Kulshekar, Mangaluru, Karnataka</p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.2)' }} className="text-xs">
            © {new Date().getFullYear()} Civic India Housing & Infrastructure Pvt. Ltd. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.15)' }} className="text-[10px] text-center max-w-xl">
            This website is purely conceptual and not a legal offering. Promoters/architects reserve the right to alter any detail, specification, or elevation mentioned herein.
          </p>
        </div>
      </div>
    </footer>
  );
}
