import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    budget: '',
    guestCount: '',
    message: '',
    newsletter: false,
    whatsappUpdates: true
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const eventTypeOptions = [
    { value: 'wedding', label: 'Wedding Celebration' },
    { value: 'engagement', label: 'Engagement Ceremony' },
    { value: 'reception', label: 'Reception Party' },
    { value: 'anniversary', label: 'Anniversary Celebration' },
    { value: 'birthday', label: 'Birthday Party' },
    { value: 'corporate', label: 'Corporate Event' },
    { value: 'cultural', label: 'Cultural Festival' },
    { value: 'other', label: 'Other Celebration' }
  ];

  const budgetOptions = [
    { value: '50000-100000', label: '₹50,000 - ₹1,00,000' },
    { value: '100000-300000', label: '₹1,00,000 - ₹3,00,000' },
    { value: '300000-500000', label: '₹3,00,000 - ₹5,00,000' },
    { value: '500000-1000000', label: '₹5,00,000 - ₹10,00,000' },
    { value: '1000000+', label: '₹10,00,000+' },
    { value: 'discuss', label: 'Let\'s Discuss' }
  ];

  const guestCountOptions = [
    { value: '1-50', label: '1-50 Guests' },
    { value: '51-100', label: '51-100 Guests' },
    { value: '101-200', label: '101-200 Guests' },
    { value: '201-300', label: '201-300 Guests' },
    { value: '301-500', label: '301-500 Guests' },
    { value: '500+', label: '500+ Guests' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) newErrors.name = 'Name is required';
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/?.test(formData?.phone?.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData?.eventType) newErrors.eventType = 'Please select an event type';
    if (!formData?.message?.trim()) newErrors.message = 'Please tell us about your event';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // WhatsApp integration with form data
      const whatsappMessage = `Hi! I've submitted a consultation request through your website.\n\nDetails:\nName: ${formData?.name}\nEvent: ${formData?.eventType}\nDate: ${formData?.eventDate || 'To be decided'}\nGuests: ${formData?.guestCount || 'To be decided'}\nBudget: ${formData?.budget || 'To be discussed'}\n\nMessage: ${formData?.message}\n\nPlease contact me for detailed consultation.`;
      
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
      
      setIsSubmitted(true);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="glassmorphic p-8 rounded-2xl text-center golden-glow-subtle"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center mx-auto mb-6 golden-glow-subtle">
              <Icon name="CheckCircle" size={32} color="#000000" />
            </div>
            <h3 className="font-headline text-2xl font-bold text-foreground mb-4">
              Thank You for Your Interest!
            </h3>
            <p className="font-body text-muted-foreground mb-6">
              Your consultation request has been received. We've also opened WhatsApp for immediate assistance. Our team will contact you within 2 hours to discuss your dream celebration.
            </p>
            <Button
              variant="default"
              onClick={() => setIsSubmitted(false)}
              className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold"
            >
              Submit Another Request
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Request Your <span className="text-accent">Free Consultation</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Share your vision with us and receive a personalized consultation with detailed planning recommendations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glassmorphic p-8 rounded-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData?.name}
                onChange={handleInputChange}
                error={errors?.name}
                required
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData?.email}
                onChange={handleInputChange}
                error={errors?.email}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData?.phone}
                onChange={handleInputChange}
                error={errors?.phone}
                required
              />

              <Select
                label="Event Type"
                options={eventTypeOptions}
                value={formData?.eventType}
                onChange={(value) => handleSelectChange('eventType', value)}
                placeholder="Select your event type"
                error={errors?.eventType}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input
                label="Preferred Event Date"
                type="date"
                name="eventDate"
                value={formData?.eventDate}
                onChange={handleInputChange}
                description="Approximate date if not confirmed"
              />

              <Select
                label="Expected Guest Count"
                options={guestCountOptions}
                value={formData?.guestCount}
                onChange={(value) => handleSelectChange('guestCount', value)}
                placeholder="Select guest count"
              />

              <Select
                label="Budget Range"
                options={budgetOptions}
                value={formData?.budget}
                onChange={(value) => handleSelectChange('budget', value)}
                placeholder="Select budget range"
              />
            </div>

            <Input
              label="Tell Us About Your Dream Event"
              type="text"
              name="message"
              placeholder="Describe your vision, special requirements, themes, or any specific ideas you have in mind..."
              value={formData?.message}
              onChange={handleInputChange}
              error={errors?.message}
              required
              className="min-h-[120px]"
            />

            <div className="space-y-4 pt-4 border-t golden-border">
              <Checkbox
                label="Send me WhatsApp updates about my event planning"
                checked={formData?.whatsappUpdates}
                onChange={(e) => handleInputChange(e)}
                name="whatsappUpdates"
                description="Get real-time updates and quick responses via WhatsApp"
              />

              <Checkbox
                label="Subscribe to our newsletter for wedding trends and tips"
                checked={formData?.newsletter}
                onChange={(e) => handleInputChange(e)}
                name="newsletter"
                description="Monthly insights, trends, and exclusive offers"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                type="submit"
                variant="default"
                loading={isSubmitting}
                iconName="Send"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold flex-1"
              >
                {isSubmitting ? 'Sending Request...' : 'Request Free Consultation'}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const message = encodeURIComponent("Hi! I'd like to discuss my event planning needs directly. Can we schedule a quick consultation call?");
                  window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                }}
                iconName="MessageCircle"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent hover:text-black"
              >
                Quick WhatsApp Chat
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
