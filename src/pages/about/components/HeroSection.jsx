import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-neon/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8">

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center space-x-2 px-4 py-2 glassmorphic rounded-full">

                <div className="w-2 h-2 bg-accent rounded-full animate-pulse-golden"></div>
                <span className="font-body text-sm text-accent">Dream Architects Since 2018</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-headline text-5xl lg:text-7xl font-bold text-foreground leading-tight">

                We Make Your
                <span className="block text-accent golden-glow">Dreams Come Alive</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="font-body text-lg text-muted-foreground leading-relaxed max-w-xl">

                Swagat Events embodies the perfect fusion of traditional Indian hospitality with contemporary luxury event production. We transform life's most precious moments into cinematic experiences through meticulous attention to detail and cultural sensitivity.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap gap-6">

              <div className="text-center">
                <div className="font-headline text-3xl font-bold text-accent">500+</div>
                <div className="font-body text-sm text-muted-foreground">Dreams Realized</div>
              </div>
              <div className="text-center">
                <div className="font-headline text-3xl font-bold text-accent">6+</div>
                <div className="font-body text-sm text-muted-foreground">Years Excellence</div>
              </div>
              <div className="text-center">
                <div className="font-headline text-3xl font-bold text-accent">50+</div>
                <div className="font-body text-sm text-muted-foreground">Vendor Partners</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative">

            <div className="relative glassmorphic rounded-3xl p-8 golden-glow-subtle">
              <Image
                src="https://images.unsplash.com/photo-1728348937755-eec5ca52c095"
                alt="Elegant Indian wedding ceremony with golden decorations and traditional mandap setup"
                className="w-full h-80 object-cover rounded-2xl" />

              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-16 h-16 glassmorphic rounded-full flex items-center justify-center golden-glow">

                <div className="w-8 h-8 bg-accent rounded-full"></div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 glassmorphic rounded-full flex items-center justify-center">

                <div className="w-6 h-6 bg-neon rounded-full animate-pulse"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default HeroSection;
