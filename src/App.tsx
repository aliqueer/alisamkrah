import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { QuoteModal } from './components/QuoteModal';
import { ServiceItem } from './types';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<ServiceItem | null>(null);

  const handleOpenQuoteForService = (service: ServiceItem) => {
    setSelectedServiceForQuote(service);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-amber-500 selection:text-slate-950 antialiased" dir="rtl">
      {/* Top Navbar */}
      <Navbar onOpenQuoteModal={() => { setSelectedServiceForQuote(null); setQuoteModalOpen(true); }} />

      {/* Hero Section */}
      <Hero onOpenQuoteModal={() => { setSelectedServiceForQuote(null); setQuoteModalOpen(true); }} />

      {/* Services Section */}
      <ServicesSection onSelectServiceForQuote={handleOpenQuoteForService} />

      {/* Before/After Gallery */}
      <BeforeAfterGallery />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials & Guarantee */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />

      {/* Mandatory Floating WhatsApp and Phone Call Buttons (0505557816) */}
      <FloatingContactButtons />

      {/* Quote Request Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialService={selectedServiceForQuote}
      />
    </div>
  );
}
