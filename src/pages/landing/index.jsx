import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from '../../components/landing/HeroSection';
import StorylineReveal from '../../components/landing/StorylineReveal';
import EventTimeline from '../../components/landing/EventTimeline';
import NumbersSection from '../../components/landing/NumbersSection';
import CinematicTestimonials from '../../components/landing/CinematicTestimonials';
import Header from '../../components/ui/Header';

const LandingPage = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Swagat Events - Premium Wedding & Event Planning | Cinematic Experiences</title>
        <meta
          name="description"
          content="Luxury Wedding & Event Directors crafting emotional, unforgettable celebrations. We turn moments into cinematic memories."
        />
        <meta name="keywords" content="wedding planning, event management, luxury weddings, cinematic celebrations, wedding directors, premium events" />
        <meta property="og:title" content="Swagat Events - We Turn Moments Into Cinematic Memories" />
        <meta property="og:description" content="Luxury Wedding & Event Directors crafting emotional, unforgettable celebrations." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-black">
        <Header />
        
        {/* Hero Section */}
        <HeroSection />
        
        {/* Storyline Reveal Section */}
        <StorylineReveal />
        
        {/* Event Timeline Section */}
        <EventTimeline />
        
        {/* Numbers Section */}
        <NumbersSection />
        
        {/* Cinematic Testimonials Section */}
        <CinematicTestimonials />
        
        {/* Footer */}
        <footer className="relative py-16 px-4 lg:px-8 bg-black border-t border-yellow-500/20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 text-black" fill="currentColor">
                      <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">Swagat Events</h3>
                    <p className="font-body text-sm text-yellow-400">Cinematic Event Directors</p>
                  </div>
                </div>
                <p className="font-body text-gray-300 leading-relaxed mb-6 max-w-md">
                  Transforming precious moments into cinematic experiences with luxury event planning expertise.
                </p>
              </div>
              
              {/* Quick Links */}
              <div>
                <h4 className="font-serif text-lg font-semibold text-white mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {[
                    { name: 'Our Services', path: '/services' },
                    { name: 'About Us', path: '/about' },
                    { name: 'Contact', path: '/contact' },
                    { name: 'Homepage', path: '/homepage' }
                  ].map((link) => (
                    <li key={link.name}>
                      <a href={link.path} className="font-body text-sm text-gray-300 hover:text-yellow-400 transition-colors">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Contact Info */}
              <div>
                <h4 className="font-serif text-lg font-semibold text-white mb-4">Get in Touch</h4>
                <div className="space-y-3">
                  <p className="font-body text-sm text-gray-300">
                    📱 +91-9876543210
                  </p>
                  <p className="font-body text-sm text-gray-300">
                    ✉️ hello@swagatevents.com
                  </p>
                  <p className="font-body text-sm text-yellow-400 font-medium">
                    Available 24/7 for consultations
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-yellow-500/20 text-center">
              <p className="font-body text-sm text-gray-400">
                © {new Date().getFullYear()} Swagat Events. All rights reserved. | We Turn Moments Into Cinematic Memories
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default LandingPage;

