import React, { useRef } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import CulturalHeroSection from './components/CulturalHeroSection';
import CulturalServicesGrid from './components/CulturalServicesGrid';
import CulturalTimelineBuilder from './components/CulturalTimelineBuilder';
import RegionalVendorDirectory from './components/RegionalVendorDirectory';
import CulturalTestimonials from './components/CulturalTestimonials';

const CulturalCelebrationHub = () => {
  const servicesRef = useRef(null);

  const handleExploreClick = () => {
    servicesRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in your cultural celebration services. I'd like to discuss traditional ceremony planning with authentic Odia customs.");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Cultural Celebration Hub - Traditional Odisha Ceremonies | Swagat Events 3D</title>
        <meta 
          name="description" 
          content="Expert traditional Odisha ceremony planning with authentic cultural customs. Specializing in weddings, sacred thread ceremonies, festivals, and regional celebrations with cultural sensitivity." 
        />
        <meta 
          name="keywords" 
          content="Odisha traditional ceremonies, cultural wedding planning, sacred thread ceremony, Odia festivals, traditional decorators, cultural musicians, regional vendors" 
        />
        <meta property="og:title" content="Cultural Celebration Hub - Traditional Odisha Ceremonies" />
        <meta 
          property="og:description" 
          content="Preserve Odisha's rich cultural heritage through authentic ceremonies and traditional celebrations with modern luxury execution." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://swagatevents3d.com/cultural-celebration-hub" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <CulturalHeroSection onExploreClick={handleExploreClick} />
          
          {/* Cultural Services Grid */}
          <div ref={servicesRef}>
            <CulturalServicesGrid />
          </div>
          
          {/* Cultural Timeline Builder */}
          <CulturalTimelineBuilder />
          
          {/* Regional Vendor Directory */}
          <RegionalVendorDirectory />
          
          {/* Cultural Testimonials */}
          <CulturalTestimonials />
          
          {/* Footer CTA Section */}
          <section className="py-20 bg-gradient-to-t from-charcoal to-background">
            <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
              <div className="glassmorphic rounded-3xl p-12 golden-border golden-glow-subtle">
                <div className="inline-flex items-center px-4 py-2 rounded-full glassmorphic mb-6">
                  <span className="text-accent font-accent text-sm">🕉️ Cultural Heritage Specialists</span>
                </div>
                
                <h2 className="font-headline text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Preserve Your Cultural Legacy with
                  <span className="text-accent block">Authentic Celebrations</span>
                </h2>
                
                <p className="font-body text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  From sacred temple ceremonies to vibrant cultural festivals, we honor Odisha's traditions while creating contemporary celebrations that resonate with modern families. Let us help you create memories that bridge generations.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <button
                    onClick={handleWhatsAppClick}
                    className="inline-flex items-center justify-center px-8 py-4 bg-accent text-black font-cta font-semibold rounded-xl hover:bg-accent/90 transition-luxury golden-glow-subtle"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    Start Cultural Consultation
                  </button>
                  
                  <button className="inline-flex items-center justify-center px-8 py-4 border border-accent/30 text-accent font-cta font-semibold rounded-xl hover:bg-accent hover:text-black transition-luxury">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    View Cultural Calendar
                  </button>
                </div>
                
                <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>500+ Cultural Ceremonies</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>25+ Traditional Rituals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>100% Cultural Authenticity</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default CulturalCelebrationHub;
