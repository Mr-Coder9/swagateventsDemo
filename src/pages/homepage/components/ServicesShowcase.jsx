import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServicesShowcase = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
  {
    id: 'luxury-weddings',
    title: 'Luxury Weddings',
    subtitle: 'Cinematic Love Stories',
    description: `Transform your special day into a cinematic masterpiece with our luxury wedding planning services.\n\nFrom intimate ceremonies to grand celebrations, we craft personalized experiences that reflect your unique love story with meticulous attention to detail and cultural authenticity.`,
    features: ['3D Venue Visualization', 'Cultural Ceremony Integration', 'Premium Vendor Network', 'Timeline Management'],
    image: "https://images.unsplash.com/photo-1679526758968-23952a1bece9",
    imageAlt: 'Elegant outdoor wedding ceremony with white chairs arranged in rows facing decorated altar with flowers',
    icon: 'Heart',
    gradient: 'from-accent/20 to-neon/10'
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    subtitle: 'Professional Excellence',
    description: `Elevate your corporate gatherings with sophisticated event management that combines professionalism with creative innovation.\n\nWe specialize in conferences, product launches, team building events, and corporate celebrations that leave lasting impressions on your stakeholders.`,
    features: ['Brand Integration', 'Technology Solutions', 'Logistics Management', 'ROI Tracking'],
    image: "https://images.unsplash.com/photo-1615659527244-4cfeb740350a",
    imageAlt: 'Modern corporate event setup with stage lighting and professional audio visual equipment in conference hall',
    icon: 'Building',
    gradient: 'from-neon/20 to-accent/10'
  },
  {
    id: 'cultural-celebrations',
    title: 'Cultural Celebrations',
    subtitle: 'Traditional Heritage',
    description: `Honor your cultural heritage with authentic celebrations that blend traditional customs with contemporary elegance.\n\nOur expertise in Odisha traditions ensures every ritual is performed with respect and grandeur, creating meaningful experiences for multi-generational families.`,
    features: ['Traditional Rituals', 'Cultural Authenticity', 'Multi-generational Planning', 'Heritage Preservation'],
    image: "https://images.unsplash.com/photo-1706362993957-f5b3aed50693",
    imageAlt: 'Traditional Indian cultural celebration with colorful decorations, marigold flowers, and ceremonial arrangements',
    icon: 'Crown',
    gradient: 'from-accent/30 to-neon/15'
  },
  {
    id: 'destination-events',
    title: 'Destination Events',
    subtitle: 'Exotic Locations',
    description: `Create unforgettable memories in breathtaking destinations with our comprehensive destination event planning services.\n\nFrom beachside ceremonies to mountain retreats, we handle every detail of your destination celebration with local expertise and luxury standards.`,
    features: ['Location Scouting', 'Travel Coordination', 'Local Vendor Management', 'Guest Experience'],
    image: "https://images.unsplash.com/photo-1680956988830-e96139ffb18f",
    imageAlt: 'Stunning beachside wedding setup with white fabric draping and tropical flowers overlooking ocean sunset',
    icon: 'MapPin',
    gradient: 'from-neon/25 to-accent/20'
  }];


  return (
    <section className="relative py-20 px-4 lg:px-8 bg-gradient-to-b from-card to-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}>

          <h2 className="font-headline text-3xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-accent">Premium Services</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover our comprehensive suite of event planning services designed to transform 
            your vision into extraordinary experiences with cinematic precision and cultural authenticity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Service Navigation */}
          <div className="space-y-4">
            {services?.map((service, index) =>
            <motion.div
              key={service?.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}>

                <motion.button
                onClick={() => setActiveService(index)}
                className={`w-full text-left glassmorphic rounded-2xl p-6 transition-luxury hover:golden-glow-subtle ${
                activeService === index ?
                `bg-gradient-to-r ${service?.gradient} golden-border` :
                'hover:bg-card/50'}`
                }
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}>

                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 glassmorphic rounded-xl flex items-center justify-center ${
                  activeService === index ? 'bg-accent/20' : 'bg-card/30'}`
                  }>
                      <Icon
                      name={service?.icon}
                      size={24}
                      color={activeService === index ? "var(--color-accent)" : "var(--color-muted-foreground)"} />

                    </div>
                    <div className="flex-1">
                      <h3 className={`font-headline text-lg font-semibold ${
                    activeService === index ? 'text-accent' : 'text-foreground'}`
                    }>
                        {service?.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {service?.subtitle}
                      </p>
                    </div>
                    <Icon
                    name="ChevronRight"
                    size={20}
                    color={activeService === index ? "var(--color-accent)" : "var(--color-muted-foreground)"} />

                  </div>
                </motion.button>
              </motion.div>
            )}
          </div>

          {/* Service Details */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="glassmorphic rounded-3xl overflow-hidden golden-border">

                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={services?.[activeService]?.image}
                    alt={services?.[activeService]?.imageAlt}
                    className="w-full h-full object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <h3 className="font-headline text-2xl font-bold text-white mb-2">
                      {services?.[activeService]?.title}
                    </h3>
                    <p className="font-body text-accent font-medium">
                      {services?.[activeService]?.subtitle}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="font-body text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
                    {services?.[activeService]?.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {services?.[activeService]?.features?.map((feature, index) =>
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-2">

                        <Icon name="Check" size={16} color="var(--color-accent)" />
                        <span className="font-body text-sm text-foreground">{feature}</span>
                      </motion.div>
                    )}
                  </div>

                  <Link to="/services">
                    <Button
                      variant="default"
                      size="sm"
                      iconName="ArrowRight"
                      iconPosition="right"
                      className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold">

                      Explore Service Details
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}>

          <Link to="/services">
            <Button
              variant="outline"
              size="lg"
              iconName="Sparkles"
              iconPosition="left"
              className="border-accent/30 text-accent hover:bg-accent hover:text-black transition-luxury px-8">

              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-neon/5 rounded-full blur-3xl" />
    </section>);

};

export default ServicesShowcase;
