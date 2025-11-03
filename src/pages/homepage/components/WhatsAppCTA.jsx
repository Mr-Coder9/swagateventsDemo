import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WhatsAppCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      setIsVisible(scrollY > windowHeight * 0.3);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setShowTooltip(true);
        setTimeout(() => setShowTooltip(false), 3000);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'd love to discuss my dream celebration with Swagat Events 3D. Can we schedule a consultation?");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  const consultationOptions = [
    {
      title: 'Quick Chat',
      description: 'Get instant answers to your questions',
      icon: 'MessageCircle',
      message: "Hi! I have some quick questions about your event planning services."
    },
    {
      title: 'Dream Consultation',
      description: 'Detailed discussion about your vision',
      icon: 'Heart',
      message: "Hi! I\'d love to discuss my dream celebration with Swagat Events 3D. Can we schedule a detailed consultation?"
    },
    {
      title: 'Budget Planning',
      description: 'Discuss pricing and packages',
      icon: 'DollarSign',
      message: "Hi! I\'m interested in learning about your pricing and packages for event planning services."
    },
    {
      title: 'Cultural Events',
      description: 'Traditional Odisha celebrations',
      icon: 'Crown',
      message: "Hi! I\'m planning a traditional Odisha celebration and would love to discuss your cultural event expertise."
    }
  ];

  return (
    <>
      {/* Floating WhatsApp Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-40"
          >
            <div className="relative">
              {/* Tooltip */}
              <AnimatePresence>
                {showTooltip && (
                  <motion.div
                    initial={{ opacity: 0, x: 20, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.8 }}
                    className="absolute right-16 bottom-2 glassmorphic rounded-2xl p-4 w-64 golden-border"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon name="MessageCircle" size={20} color="var(--color-accent)" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-headline text-sm font-semibold text-foreground mb-1">
                          Start Your Dream Consultation
                        </h4>
                        <p className="font-body text-xs text-muted-foreground">
                          Chat with us on WhatsApp for instant support and personalized planning
                        </p>
                      </div>
                    </div>
                    <div className="absolute -right-2 bottom-4 w-4 h-4 glassmorphic rotate-45 golden-border"></div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative"
              >
                <Button
                  variant="default"
                  size="icon"
                  onClick={handleWhatsAppClick}
                  className="w-16 h-16 rounded-full bg-accent text-black hover:bg-accent/90 golden-glow shadow-2xl"
                >
                  <Icon name="MessageCircle" size={28} />
                </Button>
                
                {/* Pulse Animation */}
                <div className="absolute inset-0 rounded-full bg-accent/30 animate-pulse-golden"></div>
                
                {/* Online Indicator */}
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Consultation Options Section */}
      <section className="relative py-20 px-4 lg:px-8 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-foreground mb-6">
              Start Your <span className="text-accent">Dream Consultation</span>
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Connect with our expert team instantly through WhatsApp for personalized guidance, 
              quick answers, and detailed planning discussions tailored to your celebration needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationOptions?.map((option, index) => (
              <motion.div
                key={option?.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.button
                  onClick={() => {
                    const message = encodeURIComponent(option?.message);
                    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                  }}
                  className="w-full glassmorphic rounded-2xl p-6 text-left hover:golden-glow-subtle transition-luxury group-hover:bg-accent/5"
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 glassmorphic rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon 
                        name={option?.icon} 
                        size={24} 
                        color="var(--color-accent)" 
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-headline text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                        {option?.title}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                    {option?.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs text-accent font-medium">
                      Chat Now
                    </span>
                    <Icon 
                      name="ArrowRight" 
                      size={16} 
                      color="var(--color-accent)" 
                      className="group-hover:translate-x-1 transition-transform" 
                    />
                  </div>
                </motion.button>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="glassmorphic rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-body text-sm text-muted-foreground">
                  Our team is online and ready to help
                </span>
              </div>
              
              <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
                Available 24/7 for Your Convenience
              </h3>
              
              <p className="font-body text-muted-foreground mb-6">
                Get instant responses, share your ideas, and receive expert guidance 
                whenever inspiration strikes. Your dream celebration is just a message away.
              </p>
              
              <Button
                variant="default"
                size="lg"
                onClick={handleWhatsAppClick}
                iconName="MessageCircle"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle px-8"
              >
                Start Chatting Now
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-neon/5 rounded-full blur-3xl" />
      </section>
    </>
  );
};

export default WhatsAppCTA;
