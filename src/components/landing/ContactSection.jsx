import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { toast } from 'sonner';

const contactInfo = [
    { icon: Phone, label: 'For Bookings', value: '9035200355 / 9035200356' },
    { icon: Mail, label: 'Email', value: 'info@civicindia.com' },
    { icon: MapPin, label: 'Site Location', value: 'Kulshekar, Mangaluru, Karnataka' },
    { icon: Globe, label: 'Website', value: 'www.civicindia.com' },
];

export default function ContactSection() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [sending, setSending] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        await new Promise(r => setTimeout(r, 1200));
        toast.success('Thank you! Our team will reach out to you shortly.');
        setForm({ name: '', email: '', phone: '', message: '' });
        setSending(false);
    };

    return (
        <SectionWrapper id="contact" style={{ backgroundColor: '#1F2A1A' }}>
            <SectionHeader
                label="Get In Touch"
                title="Begin Your Journey"
                subtitle="We'd love to help you find your place in this sanctuary"
                light
            />

            <div className="grid lg:grid-cols-2 gap-16">
                {/* Left */}
                <div>
                    <p style={{ color: 'rgba(245,245,240,0.58)', fontFamily: 'var(--font-poppins)' }} className="leading-relaxed mb-10">
                        Whether you have a question about plots, villa designs, or simply want to visit the site and feel the nature for yourself — we're here for you. Reach out and let us guide you through the Civic India experience.
                    </p>

                    <div className="space-y-5">
                        {contactInfo.map((c) => (
                            <div key={c.label} className="flex items-center gap-4">
                                <div
                                    style={{ backgroundColor: 'rgba(181,155,60,0.12)', border: '1px solid rgba(181,155,60,0.22)' }}
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                >
                                    <c.icon style={{ color: '#B89B3C' }} size={19} />
                                </div>
                                <div>
                                    <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.38)' }} className="text-xs mb-0.5">{c.label}</p>
                                    <p style={{ fontFamily: 'var(--font-poppins)', color: '#F5F5F0' }} className="font-medium">{c.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 rounded-2xl" style={{ backgroundColor: 'rgba(59,77,42,0.35)', border: '1px solid rgba(59,77,42,0.5)' }}>
                        <p style={{ fontFamily: 'var(--font-playfair)', color: '#F5F5F0' }} className="text-lg font-semibold mb-2">Thinking beyond business</p>
                        <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.5)' }} className="text-sm leading-relaxed">
                            From concept to completion, Civic India is dedicated to creating spaces that inspire and endure. Our mission: to build not just structures, but lasting value for generations to come.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <motion.form
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    onSubmit={handleSubmit}
                    style={{ backgroundColor: 'rgba(245,245,240,0.04)', border: '1px solid rgba(245,245,240,0.09)' }}
                    className="backdrop-blur-sm rounded-3xl p-8 space-y-5"
                >
                    {[
                        { key: 'name', placeholder: 'Your Full Name', type: 'text' },
                        { key: 'email', placeholder: 'Email Address', type: 'email' },
                        { key: 'phone', placeholder: 'Phone Number', type: 'tel' },
                    ].map((f) => (
                        <Input
                            key={f.key}
                            type={f.type}
                            placeholder={f.placeholder}
                            value={form[f.key]}
                            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                            required
                            style={{ backgroundColor: 'rgba(245,245,240,0.06)', borderColor: 'rgba(245,245,240,0.12)', color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }}
                            className="h-12 rounded-xl placeholder:text-white/30"
                        />
                    ))}
                    <Textarea
                        placeholder="Your Message (optional)"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        style={{ backgroundColor: 'rgba(245,245,240,0.06)', borderColor: 'rgba(245,245,240,0.12)', color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }}
                        className="rounded-xl placeholder:text-white/30 resize-none"
                    />
                    <button
                        type="submit"
                        disabled={sending}
                        style={{ backgroundColor: '#3B4D2A', color: '#F5F5F0', fontFamily: 'var(--font-poppins)' }}
                        className="w-full py-3.5 text-sm font-medium rounded-full transition-all duration-300 hover:brightness-110 hover:scale-[1.02] disabled:opacity-50"
                    >
                        {sending ? 'Sending…' : 'Send Enquiry'}
                    </button>
                    <p style={{ fontFamily: 'var(--font-poppins)', color: 'rgba(245,245,240,0.28)' }} className="text-xs text-center">
                        We'll respond within 24 hours · No spam, ever
                    </p>
                </motion.form>
            </div>
        </SectionWrapper>
    );
}