import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollThreshold = 20;
      
      setIsScrolled(currentScrollY > scrollThreshold);
      
      // Show header at top of page
      if (currentScrollY < scrollThreshold) {
        setIsVisible(true);
      } else {
        // Hide on scroll up, show on scroll down
        if (currentScrollY < lastScrollY) {
          // Scrolling up
          setIsVisible(true);
        } else if (currentScrollY > lastScrollY) {
          // Scrolling down
          setIsVisible(false);
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navigationItems = [
    { path: '/homepage', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/cultural-celebration-hub', label: 'Cultural Hub' },
    { path: '/resource-library', label: 'Resources' }
  ];

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'd love to discuss my dream celebration with Swagat Events 3D");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/90 backdrop-blur-md border-b border-yellow-500/20' :'bg-black/80 backdrop-blur-sm'
    } ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          {/* Logo */}
          <Link 
            to="/homepage" 
            className="flex items-center space-x-3 transition-luxury hover:scale-105"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center golden-glow-subtle">
                <svg 
                  viewBox="0 0 24 24" 
                  className="w-6 h-6 text-black"
                  fill="currentColor"
                >
                  <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-neon rounded-full animate-pulse-golden"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-headline text-xl font-bold text-foreground">
                Swagat Events
              </h1>
              <p className="font-accent text-xs text-accent -mt-1">3D Dream Architecture</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`font-body text-sm font-medium transition-luxury hover:text-accent relative group ${
                  location?.pathname === item?.path 
                    ? 'text-accent' :'text-foreground'
                }`}
              >
                {item?.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full ${
                  location?.pathname === item?.path ? 'w-full' : ''
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/contact">
              <Button 
                variant="outline" 
                size="sm"
                className="border-accent/30 text-accent hover:bg-accent hover:text-black transition-luxury"
              >
                Contact
              </Button>
            </Link>
            <Button 
              variant="default"
              size="sm"
              onClick={handleWhatsAppClick}
              iconName="MessageCircle"
              iconPosition="left"
              className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle"
            >
              WhatsApp Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg bg-black/70 backdrop-blur-sm border border-yellow-500/30 transition-luxury hover:border-yellow-500/50"
            aria-label="Toggle mobile menu"
          >
            <Icon 
              name={isMobileMenuOpen ? "X" : "Menu"} 
              size={24} 
              color="var(--color-accent)" 
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-yellow-500/20">
            <nav className="px-4 py-6 space-y-4">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block font-body text-base font-medium transition-luxury hover:text-accent hover:translate-x-2 ${
                    location?.pathname === item?.path 
                      ? 'text-accent' :'text-foreground'
                  }`}
                >
                  {item?.label}
                </Link>
              ))}
              
              <div className="pt-4 border-t golden-border space-y-3">
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button 
                    variant="outline" 
                    size="sm"
                    fullWidth
                    className="border-accent/30 text-accent hover:bg-accent hover:text-black"
                  >
                    Contact Us
                  </Button>
                </Link>
                <Button 
                  variant="default"
                  size="sm"
                  fullWidth
                  onClick={() => {
                    handleWhatsAppClick();
                    setIsMobileMenuOpen(false);
                  }}
                  iconName="MessageCircle"
                  iconPosition="left"
                  className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold"
                >
                  WhatsApp Consultation
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
      {/* Floating WhatsApp Button - Mobile Only */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <Button
          variant="default"
          size="icon"
          onClick={handleWhatsAppClick}
          className="w-14 h-14 rounded-full bg-accent text-black hover:bg-accent/90 golden-glow animate-pulse-golden shadow-golden"
        >
          <Icon name="MessageCircle" size={24} />
        </Button>
      </div>
    </header>
  );
};

export default Header;
