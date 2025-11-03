import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PricingCalculator = ({ selectedService, onClose, onGetQuote }) => {
  const [formData, setFormData] = useState({
    eventType: '',
    guestCount: '',
    duration: '',
    venue: '',
    budget: '',
    additionalServices: []
  });
  const [estimatedPrice, setEstimatedPrice] = useState(0);

  const eventTypes = [
    { value: 'wedding', label: 'Wedding', multiplier: 1.5 },
    { value: 'engagement', label: 'Engagement', multiplier: 1.2 },
    { value: 'reception', label: 'Reception', multiplier: 1.3 },
    { value: 'corporate', label: 'Corporate Event', multiplier: 1.1 },
    { value: 'birthday', label: 'Birthday Party', multiplier: 1.0 },
    { value: 'anniversary', label: 'Anniversary', multiplier: 1.1 }
  ];

  const additionalServices = [
    { id: 'photography', name: 'Professional Photography', price: 25000 },
    { id: 'videography', name: 'Cinematic Videography', price: 35000 },
    { id: 'decoration', name: 'Premium Decoration', price: 50000 },
    { id: 'catering', name: 'Luxury Catering', price: 800 }, // per person
    { id: 'entertainment', name: 'Live Entertainment', price: 40000 },
    { id: 'transport', name: 'Guest Transportation', price: 15000 }
  ];

  useEffect(() => {
    calculatePrice();
  }, [formData]);

  const calculatePrice = () => {
    let basePrice = 50000; // Base service price
    
    // Event type multiplier
    const eventType = eventTypes?.find(type => type?.value === formData?.eventType);
    if (eventType) {
      basePrice *= eventType?.multiplier;
    }

    // Guest count pricing
    const guestCount = parseInt(formData?.guestCount) || 0;
    if (guestCount > 0) {
      basePrice += guestCount * 500; // ₹500 per guest
    }

    // Duration pricing
    const duration = parseInt(formData?.duration) || 1;
    if (duration > 1) {
      basePrice += (duration - 1) * 20000; // ₹20k per additional day
    }

    // Additional services
    let additionalCost = 0;
    formData?.additionalServices?.forEach(serviceId => {
      const service = additionalServices?.find(s => s?.id === serviceId);
      if (service) {
        if (service?.id === 'catering') {
          additionalCost += service?.price * guestCount;
        } else {
          additionalCost += service?.price;
        }
      }
    });

    setEstimatedPrice(basePrice + additionalCost);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleServiceToggle = (serviceId) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: prev?.additionalServices?.includes(serviceId)
        ? prev?.additionalServices?.filter(id => id !== serviceId)
        : [...prev?.additionalServices, serviceId]
    }));
  };

  const handleSubmitQuote = () => {
    const quoteData = {
      ...formData,
      estimatedPrice,
      selectedService: selectedService?.title,
      timestamp: new Date()?.toISOString()
    };
    onGetQuote(quoteData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glassmorphic rounded-2xl p-8 golden-border max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-headline text-2xl font-bold text-foreground mb-2">
            Pricing Calculator
          </h2>
          <p className="font-body text-muted-foreground">
            Get an instant estimate for your {selectedService?.title || 'event'}
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-card rounded-full flex items-center justify-center hover:bg-accent/20 transition-luxury"
        >
          <Icon name="X" size={20} color="var(--color-foreground)" />
        </button>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="space-y-6">
          {/* Event Type */}
          <div>
            <label className="font-body text-sm font-medium text-foreground mb-3 block">
              Event Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {eventTypes?.map((type) => (
                <button
                  key={type?.value}
                  onClick={() => handleInputChange('eventType', type?.value)}
                  className={`p-3 rounded-lg border transition-luxury text-left ${
                    formData?.eventType === type?.value
                      ? 'border-accent bg-accent/10 text-accent' :'border-accent/30 text-muted-foreground hover:border-accent/50'
                  }`}
                >
                  <span className="font-body text-sm">{type?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Guest Count */}
          <Input
            label="Number of Guests"
            type="number"
            placeholder="e.g., 150"
            value={formData?.guestCount}
            onChange={(e) => handleInputChange('guestCount', e?.target?.value)}
            className="mb-4"
          />

          {/* Duration */}
          <Input
            label="Event Duration (Days)"
            type="number"
            placeholder="e.g., 2"
            value={formData?.duration}
            onChange={(e) => handleInputChange('duration', e?.target?.value)}
            className="mb-4"
          />

          {/* Venue */}
          <div>
            <label className="font-body text-sm font-medium text-foreground mb-3 block">
              Venue Type
            </label>
            <div className="grid grid-cols-1 gap-2">
              {['Hotel/Resort', 'Banquet Hall', 'Outdoor Garden', 'Beach/Destination', 'Home/Private']?.map((venue) => (
                <button
                  key={venue}
                  onClick={() => handleInputChange('venue', venue)}
                  className={`p-3 rounded-lg border transition-luxury text-left ${
                    formData?.venue === venue
                      ? 'border-accent bg-accent/10 text-accent' :'border-accent/30 text-muted-foreground hover:border-accent/50'
                  }`}
                >
                  <span className="font-body text-sm">{venue}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Services */}
          <div>
            <label className="font-body text-sm font-medium text-foreground mb-3 block">
              Additional Services
            </label>
            <div className="space-y-2">
              {additionalServices?.map((service) => (
                <div
                  key={service?.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-accent/30 hover:border-accent/50 transition-luxury"
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={formData?.additionalServices?.includes(service?.id)}
                      onChange={() => handleServiceToggle(service?.id)}
                      className="w-4 h-4 text-accent bg-transparent border-accent/50 rounded focus:ring-accent/50"
                    />
                    <span className="font-body text-sm text-foreground">
                      {service?.name}
                    </span>
                  </div>
                  <span className="font-cta text-sm font-semibold text-accent">
                    ₹{service?.price?.toLocaleString('en-IN')}
                    {service?.id === 'catering' && '/person'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price Summary Section */}
        <div className="lg:sticky lg:top-8">
          <div className="glassmorphic rounded-xl p-6 golden-border">
            <h3 className="font-headline text-xl font-semibold text-foreground mb-6">
              Price Estimate
            </h3>

            {/* Price Breakdown */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center pb-2 border-b border-accent/20">
                <span className="font-body text-sm text-muted-foreground">Base Service</span>
                <span className="font-cta text-sm font-semibold text-foreground">
                  ₹50,000
                </span>
              </div>
              
              {formData?.guestCount && (
                <div className="flex justify-between items-center pb-2 border-b border-accent/20">
                  <span className="font-body text-sm text-muted-foreground">
                    Guests ({formData?.guestCount} × ₹500)
                  </span>
                  <span className="font-cta text-sm font-semibold text-foreground">
                    ₹{(parseInt(formData?.guestCount) * 500)?.toLocaleString('en-IN')}
                  </span>
                </div>
              )}

              {formData?.additionalServices?.map(serviceId => {
                const service = additionalServices?.find(s => s?.id === serviceId);
                if (!service) return null;
                
                const cost = service?.id === 'catering' 
                  ? service?.price * (parseInt(formData?.guestCount) || 0)
                  : service?.price;

                return (
                  <div key={serviceId} className="flex justify-between items-center pb-2 border-b border-accent/20">
                    <span className="font-body text-sm text-muted-foreground">
                      {service?.name}
                    </span>
                    <span className="font-cta text-sm font-semibold text-foreground">
                      ₹{cost?.toLocaleString('en-IN')}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Total Price */}
            <div className="bg-accent/10 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-headline text-lg font-semibold text-foreground">
                  Estimated Total
                </span>
                <span className="font-headline text-2xl font-bold text-accent">
                  ₹{estimatedPrice?.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="font-body text-xs text-muted-foreground mt-2">
                *Final pricing may vary based on specific requirements
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                variant="default"
                size="lg"
                fullWidth
                onClick={handleSubmitQuote}
                iconName="Send"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle"
              >
                Request Detailed Quote
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                fullWidth
                onClick={() => {
                  const message = encodeURIComponent(`Hi! I used your pricing calculator and got an estimate of ₹${estimatedPrice?.toLocaleString('en-IN')} for my ${formData?.eventType} event. Can we discuss this further?`);
                  window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                }}
                iconName="MessageCircle"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent hover:text-black"
              >
                Discuss on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PricingCalculator;
