import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import CinematicHero from './components/CinematicHero';
import InteractiveNavigation from './components/InteractiveNavigation';
import ServicesShowcase from './components/ServicesShowcase';
import PortfolioGallery from './components/PortfolioGallery';
import TestimonialsSection from './components/TestimonialsSection';
import WhatsAppCTA from './components/WhatsAppCTA';

const Homepage = () => {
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
        <title>Swagat Events 3D - Premium Wedding & Event Planning Specialists | Odisha</title>
        <meta 
          name="description" 
          content="Transform your dreams into cinematic reality with Swagat Events 3D. Premium wedding and event planning specialists in Odisha offering 3D visualization, cultural celebrations, and luxury experiences." 
        />
        <meta name="keywords" content="wedding planning Odisha, event management Bhubaneswar, 3D event visualization, cultural celebrations, luxury weddings, destination events, corporate events Odisha" />
        <meta property="og:title" content="Swagat Events 3D - Making Every Moment Memorable" />
        <meta property="og:description" content="Premium wedding & event planning specialists crafting cinematic experiences in Odisha with 3D technology and cultural expertise." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://swagatevents3d.com/homepage" />
        <link rel="canonical" href="https://swagatevents3d.com/homepage" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EventPlanner",
            "name": "Swagat Events 3D",
            "description": "Premium wedding and event planning specialists in Odisha",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bhubaneswar",
              "addressRegion": "Odisha",
              "addressCountry": "IN"
            },
            "telephone": "+91-9876543210",
            "url": "https://swagatevents3d.com",
            "priceRange": "₹₹₹",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "150"
            }
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Cinematic Hero Section */}
        <CinematicHero />
        
        {/* Interactive Navigation */}
        <InteractiveNavigation />
        
        {/* Services Showcase */}
        <ServicesShowcase />
        
        {/* Portfolio Gallery */}
        <PortfolioGallery />
        
        {/* Testimonials Section */}
        <TestimonialsSection />
        
        {/* WhatsApp CTA */}
        <WhatsAppCTA />
        
        {/* Footer */}
        <footer className="relative py-16 px-4 lg:px-8 bg-gradient-to-t from-card to-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center golden-glow-subtle">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 text-black" fill="currentColor">
                      <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-headline text-xl font-bold text-foreground">Swagat Events 3D</h3>
                    <p className="font-accent text-sm text-accent">Dream Architecture Specialists</p>
                  </div>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6 max-w-md">
                  Transforming precious moments into cinematic experiences with cutting-edge 3D technology, 
                  cultural authenticity, and luxury event planning expertise across Odisha.
                </p>
                <div className="flex items-center space-x-4">
                  <span className="font-body text-sm text-muted-foreground">Follow us:</span>
                  <div className="flex space-x-3">
                    {['Instagram', 'Facebook', 'Youtube']?.map((social) => (
                      <button key={social} className="w-8 h-8 glassmorphic rounded-lg flex items-center justify-center hover:bg-accent/20 transition-luxury">
                        <span className="text-xs text-accent font-medium">{social?.[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Quick Links */}
              <div>
                <h4 className="font-headline text-lg font-semibold text-foreground mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {[
                    { name: 'Our Services', path: '/services' },
                    { name: 'About Us', path: '/about' },
                    { name: 'Cultural Hub', path: '/cultural-celebration-hub' },
                    { name: 'Resources', path: '/resource-library' }
                  ]?.map((link) => (
                    <li key={link?.name}>
                      <a href={link?.path} className="font-body text-sm text-muted-foreground hover:text-accent transition-colors">
                        {link?.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Contact Info */}
              <div>
                <h4 className="font-headline text-lg font-semibold text-foreground mb-4">Get in Touch</h4>
                <div className="space-y-3">
                  <p className="font-body text-sm text-muted-foreground">
                    📱 +91-9876543210
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    ✉️ hello@swagatevents3d.com
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    📍 Bhubaneswar, Odisha, India
                  </p>
                  <p className="font-body text-sm text-accent font-medium">
                    Available 24/7 for consultations
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t golden-border text-center">
              <p className="font-body text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} Swagat Events 3D. All rights reserved. | Making Every Moment Memorable
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Homepage;
