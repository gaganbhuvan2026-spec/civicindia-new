import React from 'react';
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import AboutSection from '../components/landing/AboutSection';
import NaturePhilosophy from '../components/landing/NaturePhilosophy';
import HighlightsSection from '../components/landing/HighlightsSection';
import MasterPlanSection from '../components/landing/MasterPlanSection';
import VillasSection from '../components/landing/VillasSection';
import CommunitySection from '../components/landing/CommunitySection';
import LifestyleSection from '../components/landing/LifestyleSection';
import LocationSection from '../components/landing/LocationSection';
import SustainabilitySection from '../components/landing/SustainabilitySection';
import GallerySection from '../components/landing/GallerySection';
import ContactSection from '../components/landing/ContactSection';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <NaturePhilosophy />
      <HighlightsSection />
      <MasterPlanSection />
      <LifestyleSection />
      <VillasSection />
      <CommunitySection />
      <SustainabilitySection />
      <LocationSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
