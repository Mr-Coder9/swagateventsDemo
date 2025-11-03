import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
  {
    id: 'priya-rajesh-wedding',
    name: 'Priya & Rajesh Patel',
    event: 'Traditional Odia Wedding',
    location: 'Bhubaneswar, Odisha',
    rating: 5,
    image: "https://images.unsplash.com/photo-1729107727845-ca8075208f58",
    imageAlt: 'Happy Indian couple in traditional wedding attire smiling at camera with marigold decorations',
    testimonial: `Swagat Events 3D transformed our wedding into a cinematic masterpiece that exceeded every expectation.\n\nFrom the 3D venue visualization to the seamless coordination of traditional Odia rituals, every detail was perfect. Our families still talk about how magical everything felt, and the cultural authenticity combined with modern luxury was exactly what we dreamed of.`,
    highlights: ['3D Venue Design', 'Cultural Authenticity', 'Seamless Coordination', 'Family Satisfaction'],
    date: '2024-10-15',
    budget: '₹22,00,000'
  },
  {
    id: 'tech-innovations-corp',
    name: 'Amit Kumar',
    event: 'Corporate Tech Summit',
    location: 'Cuttack, Odisha',
    rating: 5,
    image: "https://images.unsplash.com/photo-1723990720514-65968a7d517b",
    imageAlt: 'Professional businessman in navy suit smiling confidently in modern office setting',
    testimonial: `As CEO of Tech Innovations, I needed an event that would impress international clients and showcase our company's innovation.\n\nSwagat Events delivered beyond expectations with cutting-edge AV integration, flawless logistics, and attention to detail that made our summit a resounding success. The ROI on this event was exceptional.`,
    highlights: ['International Standards', 'AV Excellence', 'Flawless Logistics', 'Exceptional ROI'],
    date: '2024-09-28', budget: '₹15,50,000'
  },
  {
    id: 'cultural-heritage-festival', name: 'Dr. Sunita Mohapatra', event: 'Jagannath Cultural Festival', location: 'Puri, Odisha', rating: 5, image: "https://images.unsplash.com/photo-1624354865912-fdf2f0e09a21", imageAlt: 'Elderly Indian woman in traditional saree with warm smile and cultural jewelry',
    testimonial: `Preserving our cultural heritage while ensuring modern safety and comfort for thousands of devotees was a monumental task.\n\nSwagat Events' deep understanding of Odia traditions, combined with their professional event management expertise, created an authentic celebration that honored Lord Jagannath while providing an exceptional experience for all attendees.`,
    highlights: ['Cultural Expertise', 'Heritage Preservation', 'Crowd Management', 'Authentic Experience'],
    date: '2024-08-12',
    budget: '₹18,75,000'
  },
  {
    id: 'destination-beach-wedding',
    name: 'Kavya & Arjun Sharma',
    event: 'Beachside Destination Wedding',
    location: 'Gopalpur Beach, Odisha',
    rating: 5,
    image: "https://images.unsplash.com/photo-1570218625314-428931932480",
    imageAlt: 'Young couple in casual beach attire embracing and laughing together with ocean in background',
    testimonial: `Our dream of a romantic beachside wedding became reality thanks to Swagat Events' meticulous planning and creativity.\n\nFrom coordinating guest travel to managing weather contingencies, every challenge was handled professionally. The sunset ceremony with the Bay of Bengal as our backdrop created memories that will last a lifetime.`,
    highlights: ['Travel Coordination', 'Weather Management', 'Romantic Setting', 'Lifetime Memories'],
    date: '2024-07-20', budget: '₹16,25,000'
  }];


  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const handleTestimonialChange = (index) => {
    setActiveTestimonial(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTestimonial = testimonials?.[activeTestimonial];

  return (
    <section className="relative py-20 px-4 lg:px-8 bg-gradient-to-b from-background to-card overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}>

          <h2 className="font-headline text-3xl md:text-5xl font-bold text-foreground mb-6">
            Client <span className="text-accent">Success Stories</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover how we've transformed dreams into reality for couples, corporations, 
            and communities across Odisha with our premium event planning expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial Content */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
                className="glassmorphic rounded-3xl p-8 golden-border">

                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative">
                    <Image
                      src={currentTestimonial?.image}
                      alt={currentTestimonial?.imageAlt}
                      className="w-16 h-16 rounded-full object-cover golden-border" />

                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                      <Icon name="Check" size={12} color="black" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline text-xl font-semibold text-foreground">
                      {currentTestimonial?.name}
                    </h3>
                    <p className="font-body text-sm text-accent font-medium">
                      {currentTestimonial?.event}
                    </p>
                    <p className="font-body text-xs text-muted-foreground flex items-center mt-1">
                      <Icon name="MapPin" size={12} className="mr-1" />
                      {currentTestimonial?.location}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: currentTestimonial?.rating })?.map((_, i) =>
                    <Icon key={i} name="Star" size={16} color="var(--color-accent)" />
                    )}
                  </div>
                </div>

                <blockquote className="font-body text-muted-foreground leading-relaxed mb-6 text-lg whitespace-pre-line">
                  "{currentTestimonial?.testimonial}"
                </blockquote>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {currentTestimonial?.highlights?.map((highlight, index) =>
                  <div key={index} className="flex items-center space-x-2">
                      <Icon name="Star" size={14} color="var(--color-accent)" />
                      <span className="font-body text-sm text-foreground">{highlight}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t golden-border">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Icon name="Calendar" size={14} className="mr-1" />
                      {new Date(currentTestimonial.date)?.toLocaleDateString('en-IN')}
                    </span>
                    <span className="flex items-center">
                      <Icon name="DollarSign" size={14} className="mr-1" />
                      {currentTestimonial?.budget}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MessageCircle"
                    iconPosition="left"
                    className="text-accent hover:text-accent/80 hover:bg-accent/10"
                    onClick={() => {
                      const message = encodeURIComponent(`Hi! I saw ${currentTestimonial?.name}'s testimonial about their ${currentTestimonial?.event}. I'd love to discuss a similar event.`);
                      window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                    }}>

                    Chat About Similar Event
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Testimonial Navigation */}
          <div className="order-1 lg:order-2">
            <div className="space-y-4">
              {testimonials?.map((testimonial, index) =>
              <motion.button
                key={testimonial?.id}
                onClick={() => handleTestimonialChange(index)}
                className={`w-full text-left glassmorphic rounded-2xl p-4 transition-luxury hover:golden-glow-subtle ${
                activeTestimonial === index ?
                'bg-accent/10 golden-border' : 'hover:bg-card/50'}`
                }
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}>

                  <div className="flex items-center space-x-3">
                    <Image
                    src={testimonial?.image}
                    alt={testimonial?.imageAlt}
                    className="w-12 h-12 rounded-full object-cover" />

                    <div className="flex-1">
                      <h4 className={`font-headline text-sm font-semibold ${
                    activeTestimonial === index ? 'text-accent' : 'text-foreground'}`
                    }>
                        {testimonial?.name}
                      </h4>
                      <p className="font-body text-xs text-muted-foreground">
                        {testimonial?.event}
                      </p>
                      <div className="flex items-center space-x-1 mt-1">
                        {Array.from({ length: testimonial?.rating })?.map((_, i) =>
                      <Icon key={i} name="Star" size={10} color="var(--color-accent)" />
                      )}
                      </div>
                    </div>
                    <div className={`w-2 h-8 rounded-full transition-colors ${
                  activeTestimonial === index ? 'bg-accent' : 'bg-muted'}`
                  } />
                  </div>
                </motion.button>
              )}
            </div>

            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}>

              <div className="glassmorphic rounded-2xl p-6">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <Icon name="Star" size={20} color="var(--color-accent)" />
                  <span className="font-headline text-2xl font-bold text-accent">4.9/5</span>
                </div>
                <p className="font-body text-sm text-muted-foreground mb-4">
                  Average rating from 150+ satisfied clients
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="ExternalLink"
                  iconPosition="right"
                  className="border-accent/30 text-accent hover:bg-accent hover:text-black">

                  View All Reviews
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Background Decorative Elements */}
      <div className="absolute top-32 right-10 w-28 h-28 bg-accent/10 rounded-full blur-2xl" />
      <div className="absolute bottom-32 left-10 w-36 h-36 bg-neon/10 rounded-full blur-2xl" />
    </section>);

};

export default TestimonialsSection;
