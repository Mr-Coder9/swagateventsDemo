import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import BrandStorySection from './components/BrandStorySection';
import TeamSection from './components/TeamSection';
import AwardsSection from './components/AwardsSection';
import ValuesSection from './components/ValuesSection';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us - Swagat Events 3D | Premium Wedding & Event Planning Specialists</title>
        <meta 
          name="description" 
          content="Discover Swagat Events 3D's story - Odisha's premier wedding and event planning specialists. Meet our expert team, learn about our cultural heritage approach, and see why we're the trusted choice for luxury celebrations." 
        />
        <meta name="keywords" content="about swagat events, wedding planners odisha, event planning team, cultural celebrations, luxury weddings, traditional ceremonies" />
        <meta property="og:title" content="About Swagat Events 3D - Dream Architects Since 2018" />
        <meta property="og:description" content="We Make Your Dreams Come Alive - Premium wedding & event planning specialists combining traditional Indian hospitality with contemporary luxury." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          <BrandStorySection />
          <TeamSection />
          <ValuesSection />
          <AwardsSection />
        </main>

        {/* Footer */}
        <footer className="bg-card border-t golden-border py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center golden-glow-subtle">
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-6 h-6 text-black"
                    fill="currentColor"
                  >
                    <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-foreground">Swagat Events</h3>
                  <p className="font-accent text-xs text-accent -mt-1">3D Dream Architecture</p>
                </div>
              </div>
              
              <p className="font-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                Making every moment memorable through the perfect fusion of traditional Indian hospitality and contemporary luxury event production.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-6">
                <span>Premium Wedding Planning</span>
                <span>•</span>
                <span>Cultural Celebrations</span>
                <span>•</span>
                <span>3D Event Design</span>
                <span>•</span>
                <span>Luxury Experiences</span>
              </div>
              
              <div className="border-t golden-border pt-6">
                <p className="font-body text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} Swagat Events 3D. All rights reserved. | Crafted with ❤️ in Odisha
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default About;
