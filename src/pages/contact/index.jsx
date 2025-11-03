import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContactHero from './components/ContactHero';
import ContactMethods from './components/ContactMethods';
import ContactForm from './components/ContactForm';
import LocationInfo from './components/LocationInfo';
import FAQSection from './components/FAQSection';
import LiveChat from './components/LiveChat';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact & Consultation - Swagat Events 3D | Premium Event Planning</title>
        <meta name="description" content="Connect with Swagat Events 3D for premium event planning consultation. WhatsApp, phone, email, and studio visits available. Free consultation with 3D visualization." />
        <meta name="keywords" content="event planning consultation, wedding planner contact, Bhubaneswar events, 3D visualization studio, premium event services" />
        <meta property="og:title" content="Contact Swagat Events 3D - Premium Event Planning Consultation" />
        <meta property="og:description" content="Get in touch for your dream celebration. Multiple contact options including WhatsApp, phone, email, and studio visits." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <ContactHero />
          <ContactMethods />
          <ContactForm />
          <LocationInfo />
          <FAQSection />
        </main>

        <LiveChat />
      </div>
    </>
  );
};

export default ContactPage;
