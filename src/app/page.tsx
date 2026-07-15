'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFAB from '@/components/layout/WhatsAppFAB';
import CookieBanner from '@/components/layout/CookieBanner';

import {
  HeroSection,
  StatsSection,
  AboutSection,
  TimelineSection,
  RoraimaSection,
  CausesSection,
  ListeningSection,
  VideoSection,
  InstagramSection,
  ParticipateSection,
  ContactSection,
} from '@/components/sections/HomeSections';

const Preloader = dynamic(() => import('@/components/layout/Preloader'), {
  ssr: false,
});

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Simulate resource loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      // Small delay for transition
      const timer = setTimeout(() => setShowContent(true), 300);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  return (
    <>
      {/* Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Main content */}
      <div
        className="transition-opacity duration-700"
        style={{ opacity: showContent ? 1 : 0 }}
      >
        <Header />

        <main>
          <HeroSection />
          <StatsSection />
          <AboutSection />
          <TimelineSection />
          <RoraimaSection />
          <CausesSection />
          <ListeningSection />
          <VideoSection />
          <InstagramSection />
          <ParticipateSection />
          <ContactSection />
        </main>

        <Footer />
        <WhatsAppFAB />
        <CookieBanner />
      </div>
    </>
  );
}
