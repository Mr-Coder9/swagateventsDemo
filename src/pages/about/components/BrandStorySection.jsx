import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const BrandStorySection = () => {
  const storyPoints = [
    {
      icon: "Heart",
      title: "Cultural Heritage",
      description: "Rooted in the rich traditions of Odisha, we honor cultural values while embracing modern innovation."
    },
    {
      icon: "Sparkles",
      title: "Cinematic Excellence",
      description: "Every event is crafted as a visual masterpiece with attention to lighting, staging, and emotional storytelling."
    },
    {
      icon: "Users",
      title: "Personal Touch",
      description: "We believe every celebration tells a unique story, and we're here to bring that narrative to life."
    },
    {
      icon: "Award",
      title: "Premium Standards",
      description: "Uncompromising quality in every detail, from vendor selection to final execution."
    }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 glassmorphic rounded-full mb-6"
          >
            <Icon name="BookOpen" size={16} color="var(--color-accent)" />
            <span className="font-body text-sm text-accent">Our Story</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-headline text-4xl lg:text-6xl font-bold text-foreground mb-6"
          >
            The Art of
            <span className="block text-accent">Celebration</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Born from a passion to transform ordinary moments into extraordinary memories, Swagat Events represents the perfect harmony between traditional Indian hospitality and contemporary luxury. Our name "Swagat" meaning "welcome" reflects our core philosophy of embracing every client as family and every event as a sacred celebration.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {storyPoints?.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glassmorphic p-6 rounded-2xl hover:golden-glow-subtle transition-luxury group"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-luxury">
                <Icon name={point?.icon} size={24} color="var(--color-accent)" />
              </div>
              <h3 className="font-headline text-xl font-semibold text-foreground mb-3">
                {point?.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {point?.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glassmorphic p-8 lg:p-12 rounded-3xl golden-border"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-headline text-3xl font-bold text-foreground mb-6">
                Our Philosophy
              </h3>
              <div className="space-y-4">
                <p className="font-body text-muted-foreground leading-relaxed">
                  We believe that every celebration is a story waiting to be told with golden threads of memory, premium aesthetics, and emotional resonance. Our approach transcends ordinary event planning to create legendary experiences that become cherished family narratives for generations.
                </p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Through meticulous attention to detail, cultural sensitivity, and cutting-edge production values, we position ourselves as dream architects who understand the profound significance of life's milestone moments.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="Check" size={16} color="var(--color-background)" />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                    Cultural Authenticity
                  </h4>
                  <p className="font-body text-sm text-muted-foreground">
                    Seamless blend of traditional values with modern expression
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="Check" size={16} color="var(--color-background)" />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                    Cinematic Vision
                  </h4>
                  <p className="font-body text-sm text-muted-foreground">
                    Every event crafted as a visual masterpiece with emotional storytelling
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="Check" size={16} color="var(--color-background)" />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                    Premium Excellence
                  </h4>
                  <p className="font-body text-sm text-muted-foreground">
                    Uncompromising quality standards in every aspect of execution
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStorySection;
