import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceModal = ({ service, isOpen, onClose, onGetQuote }) => {
  if (!service) return null;

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Hi! I'm interested in your ${service?.title} service. Can we discuss the details?`);
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glassmorphic rounded-2xl golden-border"
            onClick={(e) => e?.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-luxury"
            >
              <Icon name="X" size={20} color="var(--color-foreground)" />
            </button>

            {/* Header Image */}
            <div className="relative h-64 overflow-hidden rounded-t-2xl">
              <Image
                src={service?.image}
                alt={service?.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              {/* Service Title Overlay */}
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon name={service?.icon} size={24} color="var(--color-accent)" />
                  </div>
                  <div>
                    <h2 className="font-headline text-3xl font-bold text-foreground">
                      {service?.title}
                    </h2>
                    <p className="font-body text-accent font-semibold">
                      Starting from {service?.startingPrice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column - Description & Features */}
                <div>
                  <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
                    Service Overview
                  </h3>
                  <p className="font-body text-muted-foreground mb-6 leading-relaxed">
                    {service?.fullDescription || service?.description}
                  </p>

                  <h4 className="font-headline text-lg font-semibold text-foreground mb-4">
                    What's Included
                  </h4>
                  <div className="space-y-3">
                    {service?.features?.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center mt-0.5">
                          <Icon name="Check" size={12} color="var(--color-accent)" />
                        </div>
                        <span className="font-body text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Right Column - Pricing & CTA */}
                <div>
                  <div className="glassmorphic rounded-xl p-6 golden-border mb-6">
                    <h4 className="font-headline text-lg font-semibold text-foreground mb-4">
                      Package Options
                    </h4>
                    
                    {service?.packages?.map((pkg, index) => (
                      <div key={index} className="border-b border-accent/20 last:border-b-0 pb-4 last:pb-0 mb-4 last:mb-0">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-cta font-semibold text-foreground">
                            {pkg?.name}
                          </h5>
                          <span className="font-cta font-bold text-accent">
                            {pkg?.price}
                          </span>
                        </div>
                        <p className="font-body text-xs text-muted-foreground">
                          {pkg?.description}
                        </p>
                      </div>
                    )) || (
                      <div className="text-center py-4">
                        <p className="font-body text-muted-foreground mb-2">
                          Custom pricing based on your requirements
                        </p>
                        <p className="font-cta text-2xl font-bold text-accent">
                          {service?.startingPrice}
                        </p>
                        <p className="font-body text-xs text-muted-foreground">
                          Starting price
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Button
                      variant="default"
                      size="lg"
                      fullWidth
                      onClick={() => onGetQuote(service)}
                      iconName="Calculator"
                      iconPosition="left"
                      className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle"
                    >
                      Get Custom Quote
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      onClick={handleWhatsAppClick}
                      iconName="MessageCircle"
                      iconPosition="left"
                      className="border-accent/30 text-accent hover:bg-accent hover:text-black"
                    >
                      WhatsApp Consultation
                    </Button>
                  </div>

                  {/* Trust Indicators */}
                  <div className="mt-6 pt-6 border-t border-accent/20">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Icon name="Shield" size={16} color="var(--color-accent)" />
                        <span className="font-body text-muted-foreground">
                          100% Satisfaction Guaranteed
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Clock" size={16} color="var(--color-accent)" />
                        <span className="font-body text-muted-foreground">
                          24/7 Support
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceModal;
