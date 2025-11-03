import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CulturalHeroSection = ({ onExploreClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-charcoal to-background">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-neon/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 rounded-full glassmorphic mb-6">

            <span className="text-accent font-accent text-sm">🕉️ Cultural Heritage Specialists</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-headline text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">

            Celebrating
            <span className="text-accent block">Odisha's Rich</span>
            Cultural Legacy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-body text-lg text-muted-foreground mb-8 max-w-xl">

            From sacred temple ceremonies to vibrant cultural festivals, we honor Odisha's traditions while creating contemporary celebrations that resonate with modern families.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

            <Button
              variant="default"
              size="lg"
              onClick={onExploreClick}
              iconName="Sparkles"
              iconPosition="left"
              className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle">

              Explore Cultural Services
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Calendar"
              iconPosition="left"
              className="border-accent/30 text-accent hover:bg-accent hover:text-black transition-luxury">

              View Cultural Calendar
            </Button>
          </motion.div>
        </motion.div>

        {/* Visual Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative">

          <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden glassmorphic golden-glow-subtle">
            <Image
              src="https://images.unsplash.com/photo-1576470188704-277a8734ad62"
              alt="Traditional Odisha temple ceremony with decorated mandap, marigold flowers, and cultural performers in traditional attire"
              className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            
            {/* Floating Cultural Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-6 right-6 glassmorphic p-3 rounded-lg">

              <span className="text-2xl">🪔</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute bottom-6 left-6 glassmorphic p-3 rounded-lg">

              <span className="text-2xl">🌺</span>
            </motion.div>
          </div>

          {/* Stats Cards */}
          <div className="absolute -bottom-6 -left-6 glassmorphic p-4 rounded-xl golden-border">
            <div className="text-center">
              <div className="text-2xl font-headline font-bold text-accent">500+</div>
              <div className="text-sm text-muted-foreground">Cultural Ceremonies</div>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 glassmorphic p-4 rounded-xl golden-border">
            <div className="text-center">
              <div className="text-2xl font-headline font-bold text-accent">25+</div>
              <div className="text-sm text-muted-foreground">Traditional Rituals</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

};

export default CulturalHeroSection;
