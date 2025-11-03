import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CulturalServicesGrid = () => {
  const culturalServices = [
  {
    id: 1,
    title: "Traditional Wedding Ceremonies",
    description: "Complete Odia wedding rituals including Nirbandh, Jaimala, and Saptapadi with authentic cultural elements and modern luxury execution.",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1663321870049-467a89f2137a",
    imageAlt: "Traditional Indian wedding ceremony with bride and groom in red and gold attire performing sacred rituals under decorated mandap",
    rituals: ["Nirbandh Ceremony", "Jaimala Exchange", "Saptapadi Ritual", "Sindoor Daan"],
    duration: "3-5 Days",
    families: "200+ Families Served"
  },
  {
    id: 2,
    title: "Sacred Thread Ceremonies",
    description: "Upanayana (Sacred Thread) ceremonies with proper Vedic rituals, traditional decorations, and family-centered celebrations.",
    icon: "Users",
    image: "https://images.unsplash.com/photo-1551156565-601123aea951",
    imageAlt: "Young boy in traditional white dhoti receiving sacred thread ceremony with family members and priest in decorated venue",
    rituals: ["Mundan Ceremony", "Sacred Thread Ritual", "Vedic Chanting", "Family Blessings"],
    duration: "1-2 Days",
    families: "150+ Ceremonies"
  },
  {
    id: 3,
    title: "Festival Celebrations",
    description: "Durga Puja, Kali Puja, Jagannath Rath Yatra, and other Odia festivals with authentic decorations and cultural programs.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1665663700550-08160d771541",
    imageAlt: "Colorful Durga Puja pandal with ornate decorations, marigold flowers, and devotees in traditional attire celebrating",
    rituals: ["Pandal Setup", "Cultural Programs", "Traditional Dance", "Community Feast"],
    duration: "5-10 Days",
    families: "50+ Communities"
  },
  {
    id: 4,
    title: "Annaprashan Ceremonies",
    description: "First rice feeding ceremonies with traditional rituals, family gatherings, and cultural significance preservation.",
    icon: "Baby",
    image: "https://images.unsplash.com/photo-1721042600129-ec00225192b0",
    imageAlt: "Baby in traditional silk outfit during first rice feeding ceremony with family members in decorated home setting",
    rituals: ["Rice Feeding Ritual", "Family Blessings", "Traditional Songs", "Photography"],
    duration: "1 Day",
    families: "300+ Babies Blessed"
  },
  {
    id: 5,
    title: "Griha Pravesh Ceremonies",
    description: "Housewarming ceremonies with Vastu rituals, traditional decorations, and family celebrations for new beginnings.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1687227496409-25abef9b6ebf",
    imageAlt: "New home entrance decorated with mango leaves, marigold garlands, and rangoli patterns for housewarming ceremony",
    rituals: ["Vastu Puja", "Kalash Sthapana", "Havan Ceremony", "Family Feast"],
    duration: "1 Day",
    families: "100+ New Homes"
  },
  {
    id: 6,
    title: "Cultural Dance Programs",
    description: "Odissi dance performances, folk dances, and cultural entertainment programs for authentic celebration experiences.",
    icon: "Music",
    image: "https://images.unsplash.com/photo-1704312507820-08d6165145df",
    imageAlt: "Graceful Odissi dancer in traditional costume performing classical dance with intricate hand gestures and expressions",
    rituals: ["Odissi Performance", "Folk Dance", "Musical Programs", "Cultural Shows"],
    duration: "2-4 Hours",
    families: "500+ Events"
  }];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-charcoal">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <div className="inline-flex items-center px-4 py-2 rounded-full glassmorphic mb-6">
            <Icon name="Star" size={16} className="text-accent mr-2" />
            <span className="text-accent font-accent text-sm">Cultural Expertise</span>
          </div>
          
          <h2 className="font-headline text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Traditional Ceremonies &
            <span className="text-accent block">Cultural Celebrations</span>
          </h2>
          
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Preserving Odisha's rich cultural heritage through authentic ceremonies, traditional rituals, and contemporary celebration experiences that honor our ancestors while creating lasting memories.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {culturalServices?.map((service) =>
          <motion.div
            key={service?.id}
            variants={cardVariants}
            className="group glassmorphic rounded-2xl overflow-hidden golden-border hover:golden-glow-subtle transition-luxury">

              <div className="relative h-48 overflow-hidden">
                <Image
                src={service?.image}
                alt={service?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-luxury" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <div className="absolute top-4 left-4 glassmorphic p-2 rounded-lg">
                  <Icon name={service?.icon} size={20} className="text-accent" />
                </div>
                
                <div className="absolute bottom-4 right-4 glassmorphic px-3 py-1 rounded-full">
                  <span className="text-xs text-accent font-medium">{service?.duration}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-headline text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-luxury">
                  {service?.title}
                </h3>
                
                <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-3">
                  {service?.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Experience:</span>
                    <span className="text-accent font-medium">{service?.families}</span>
                  </div>
                  
                  <div>
                    <span className="text-xs text-muted-foreground mb-2 block">Key Rituals:</span>
                    <div className="flex flex-wrap gap-1">
                      {service?.rituals?.slice(0, 2)?.map((ritual, index) =>
                    <span
                      key={index}
                      className="text-xs px-2 py-1 glassmorphic rounded-full text-accent">

                          {ritual}
                        </span>
                    )}
                      {service?.rituals?.length > 2 &&
                    <span className="text-xs px-2 py-1 glassmorphic rounded-full text-muted-foreground">
                          +{service?.rituals?.length - 2} more
                        </span>
                    }
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t golden-border">
                  <span className="text-xs text-muted-foreground">Learn More</span>
                  <Icon
                  name="ArrowRight"
                  size={16}
                  className="text-accent group-hover:translate-x-1 transition-luxury" />

                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

};

export default CulturalServicesGrid;
