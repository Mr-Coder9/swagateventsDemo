import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CulturalTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
  {
    id: 1,
    name: "Priya & Rajesh Patel",
    ceremony: "Traditional Odia Wedding",
    location: "Bhubaneswar",
    date: "March 2024",
    rating: 5,
    image: "https://images.unsplash.com/photo-1629371210928-5d24d37e68b6",
    imageAlt: "Happy Indian couple in traditional red and gold wedding attire smiling after their ceremony",
    avatar: "https://images.unsplash.com/photo-1619734174708-709be4bd4153",
    avatarAlt: "Professional headshot of Indian woman with long black hair in traditional jewelry",
    testimonial: `Swagat Events made our dream wedding come true with perfect attention to every Odia tradition. From the Nirbandh ceremony to the final Saptapadi, every ritual was performed with such authenticity and respect.\n\nThe team's knowledge of our cultural customs was incredible. They explained each ritual's significance to our younger family members and ensured everything was done according to proper traditions.\n\nOur guests are still talking about how beautifully organized everything was. The decorations, the timing, the cultural programs - everything was flawless!`,
    highlights: [
    "Authentic ritual execution",
    "Cultural education for family",
    "Perfect timing coordination",
    "Traditional decoration expertise"],

    videoUrl: "https://example.com/video1"
  },
  {
    id: 2,
    name: "Sunita Mohapatra",
    ceremony: "Sacred Thread Ceremony",
    location: "Cuttack",
    date: "February 2024",
    rating: 5,
    image: "https://images.unsplash.com/photo-1551156565-601123aea951",
    imageAlt: "Young boy in traditional white dhoti during sacred thread ceremony with family members blessing him",
    avatar: "https://images.unsplash.com/photo-1675018996208-82bb75020592",
    avatarAlt: "Professional headshot of middle-aged Indian woman with traditional bindi and elegant saree",
    testimonial: `My son's Upanayana ceremony was handled with such care and cultural sensitivity. The team arranged for a learned pandit who explained every step of the ritual in both Sanskrit and Odia.\n\nWhat impressed me most was their attention to traditional details - from the proper timing according to the lunar calendar to the authentic preparation of sacred items.\n\nThe photography team captured every precious moment, and the cultural significance was preserved beautifully. Our family felt truly blessed by the entire experience.`,
    highlights: [
    "Learned pandit arrangement",
    "Proper ritual timing",
    "Sacred item preparation",
    "Cultural moment preservation"],

    videoUrl: "https://example.com/video2"
  },
  {
    id: 3,
    name: "Jagannath Temple Committee",
    ceremony: "Durga Puja Festival",
    location: "Puri",
    date: "October 2023",
    rating: 5,
    image: "https://images.unsplash.com/photo-1636599485036-aab9ffb07ffd",
    imageAlt: "Elaborate Durga Puja pandal with ornate decorations, goddess statue, and devotees offering prayers",
    avatar: "https://images.unsplash.com/photo-1674702140113-ac1235dcb274",
    avatarAlt: "Professional headshot of elderly Indian man with white beard in traditional kurta and tilaka",
    testimonial: `Swagat Events organized our community Durga Puja with exceptional dedication to traditional values. Their understanding of religious protocols and community needs was remarkable.\n\nThe pandal decoration reflected authentic Bengali-Odia fusion style, and the cultural programs showcased local talent beautifully. The team managed logistics for over 5000 devotees seamlessly.\n\nTheir respect for religious sentiments and ability to blend tradition with modern organization made this our most successful celebration in years.`,
    highlights: [
    "Religious protocol expertise",
    "Community logistics management",
    "Authentic decoration style",
    "Local talent showcase"],

    videoUrl: "https://example.com/video3"
  },
  {
    id: 4,
    name: "Anita & Subash Kumar",
    ceremony: "Griha Pravesh Ceremony",
    location: "Berhampur",
    date: "January 2024",
    rating: 5,
    image: "https://images.unsplash.com/photo-1605343339976-62256e10e502",
    imageAlt: "New home entrance beautifully decorated with mango leaves, marigold garlands, and traditional rangoli patterns",
    avatar: "https://images.unsplash.com/photo-1619734174708-709be4bd4153",
    avatarAlt: "Professional headshot of Indian woman with shoulder-length hair in modern traditional outfit",
    testimonial: `Our housewarming ceremony was transformed into a beautiful cultural celebration. The team's knowledge of Vastu principles and traditional housewarming rituals was impressive.\n\nThey coordinated with local pandits, arranged for proper puja materials, and even organized a small cultural program for our guests. The decoration was elegant yet traditional.\n\nWhat we loved most was how they made our new house feel blessed and welcomed according to our cultural traditions. It truly felt like a sacred beginning.`,
    highlights: [
    "Vastu principle knowledge",
    "Traditional ritual coordination",
    "Cultural program organization",
    "Sacred blessing atmosphere"],

    videoUrl: "https://example.com/video4"
  }];


  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const currentTestimonial = testimonials?.[activeTestimonial];

  return (
    <section className="py-20 bg-gradient-to-b from-charcoal to-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <div className="inline-flex items-center px-4 py-2 rounded-full glassmorphic mb-6">
            <Icon name="Heart" size={16} className="text-accent mr-2" />
            <span className="text-accent font-accent text-sm">Client Stories</span>
          </div>
          
          <h2 className="font-headline text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Cultural Celebration
            <span className="text-accent block">Success Stories</span>
          </h2>
          
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Hear from families who trusted us with their most sacred moments and cultural celebrations across Odisha.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial Content */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.5 }}
                className="glassmorphic rounded-2xl p-8 golden-border">

                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="relative">
                    <Image
                      src={currentTestimonial?.avatar}
                      alt={currentTestimonial?.avatarAlt}
                      className="w-16 h-16 rounded-full object-cover golden-border" />

                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                      <Icon name="CheckCircle" size={14} className="text-black" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-headline text-xl font-bold text-foreground mb-1">
                      {currentTestimonial?.name}
                    </h3>
                    <p className="text-accent font-medium text-sm mb-2">
                      {currentTestimonial?.ceremony}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Icon name="MapPin" size={12} />
                        <span>{currentTestimonial?.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Icon name="Calendar" size={12} />
                        <span>{currentTestimonial?.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    {[...Array(currentTestimonial?.rating)]?.map((_, i) =>
                    <Icon key={i} name="Star" size={16} className="text-accent fill-current" />
                    )}
                  </div>
                </div>

                {/* Testimonial Text */}
                <div className="mb-6">
                  <blockquote className="font-body text-foreground leading-relaxed whitespace-pre-line">
                    "{currentTestimonial?.testimonial}"
                  </blockquote>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-headline font-semibold text-foreground mb-3">Key Highlights:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {currentTestimonial?.highlights?.map((highlight, index) =>
                    <div key={index} className="flex items-center gap-2">
                        <Icon name="CheckCircle" size={14} className="text-accent" />
                        <span className="text-sm text-muted-foreground">{highlight}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-6 border-t golden-border">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={prevTestimonial}
                      iconName="ChevronLeft"
                      className="border-accent/30 text-accent hover:bg-accent hover:text-black" />

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={nextTestimonial}
                      iconName="ChevronRight"
                      className="border-accent/30 text-accent hover:bg-accent hover:text-black" />

                  </div>
                  
                  <div className="flex items-center gap-2">
                    {testimonials?.map((_, index) =>
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-luxury ${
                      index === activeTestimonial ? 'bg-accent' : 'bg-accent/30'}`
                      } />

                    )}
                  </div>
                  
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Play"
                    iconPosition="left"
                    className="bg-accent text-black hover:bg-accent/90">

                    Watch Video
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Visual Content */}
          <div className="order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative">

                <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden glassmorphic golden-glow-subtle">
                  <Image
                    src={currentTestimonial?.image}
                    alt={currentTestimonial?.imageAlt}
                    className="w-full h-full object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-20 h-20 bg-accent/90 rounded-full flex items-center justify-center golden-glow-subtle backdrop-blur-sm">

                      <Icon name="Play" size={32} className="text-black ml-1" />
                    </motion.button>
                  </div>
                  
                  {/* Info Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glassmorphic p-4 rounded-xl">
                      <h4 className="font-headline font-bold text-foreground mb-1">
                        {currentTestimonial?.ceremony}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-accent">{currentTestimonial?.location}</span>
                        <span className="text-sm text-muted-foreground">{currentTestimonial?.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 glassmorphic p-3 rounded-xl golden-border">

                  <div className="text-center">
                    <div className="text-lg font-headline font-bold text-accent">5.0</div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute -bottom-4 -left-4 glassmorphic p-3 rounded-xl golden-border">

                  <div className="text-center">
                    <div className="text-lg font-headline font-bold text-accent">100%</div>
                    <div className="text-xs text-muted-foreground">Satisfied</div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16">

          <div className="glassmorphic rounded-2xl p-8 golden-border max-w-4xl mx-auto">
            <h3 className="font-headline text-2xl font-bold text-foreground mb-4">
              Ready to Create Your Own Cultural Success Story?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join hundreds of families who have trusted us with their most precious cultural celebrations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="MessageCircle"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold">

                Share Your Requirements
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent hover:text-black">

                Schedule Consultation
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

};

export default CulturalTestimonials;
