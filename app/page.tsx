'use client';
// app/page.tsx
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Events from '@/components/sections/Events';
import Classes from '@/components/sections/Classes';
import WhyUs from '@/components/sections/WhyUs';
import Testimonials from '@/components/sections/Testimonials';
import Gallery from '@/components/sections/Gallery';
import CTA from '@/components/sections/CTA';
import AuthModal from '@/components/ui/AuthModal';

export default function HomePage() {
  const [authModal, setAuthModal] = useState<{ open: boolean; tab: 'login' | 'signup' }>({
    open: false,
    tab: 'signup',
  });

  const openSignup = () => setAuthModal({ open: true, tab: 'signup' });
  const openLogin  = () => setAuthModal({ open: true, tab: 'login' });

  return (
    <>
      <Navbar />
      <main>
        <Hero onOpenSignup={openSignup} />
        <About />
        <Events />
        <Classes />
        <WhyUs />
        <Testimonials />
        <Gallery />
        <CTA onOpenSignup={openSignup} />
      </main>
      <Footer />
      <AuthModal
        isOpen={authModal.open}
        onClose={() => setAuthModal(p => ({ ...p, open: false }))}
        defaultTab={authModal.tab}
      />
    </>
  );
}
