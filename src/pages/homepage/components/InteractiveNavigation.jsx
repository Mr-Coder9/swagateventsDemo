import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveNavigation = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const navigationCards = [
    {
      id: 'services',
      title: 'Our Services',
      description: 'Discover our premium wedding and event planning services',
      icon: 'Sparkles',
      route: '/services',
      gradient: 'from-accent/20 to-accent/5',
      particles: 15
    },
    {
      id: 'about',
      title: 'Our Story',
      description: 'Meet the team behind Odisha\'s most innovative event specialists',
      icon: 'Users',
      route: '/about',
      gradient: 'from-neon/20 to-neon/5',
      particles: 12
    },
    {
      id: 'cultural',
      title: 'Cultural Hub',
      description: 'Traditional Odisha ceremonies with contemporary luxury',
      icon: 'Crown',
      route: '/cultural-celebration-hub',
      gradient: 'from-accent/30 to-neon/10',
      particles: 18
    },
    {
      id: 'resources',
      title: 'Planning Resources',
      description: 'Expert guides and tools for your perfect celebration',
      icon: 'BookOpen',
      route: '/resource-library',
      gradient: 'from-neon/15 to-accent/10',
      particles: 10
    }
  ];

  const FloatingParticles = ({ count, cardId }) => {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: count })?.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-accent rounded-full"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: 0
            }}
            animate={hoveredCard === cardId ? {
              x: [null, Math.random() * 100 + '%'],
              y: [null, Math.random() * 100 + '%'],
              opacity: [0, 1, 0]
            } : {}}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="relative py-20 px-4 lg:px-8 bg-gradient-to-b from-background to-card">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-foreground mb-6">
            Explore Our <span className="text-accent">3D Universe</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Navigate through our immersive sections and discover how we transform 
            dreams into cinematic reality with cutting-edge technology and cultural expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {navigationCards?.map((card, index) => (
            <motion.div
              key={card?.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <Link to={card?.route}>
                <motion.div
                  className={`relative glassmorphic rounded-2xl p-6 h-80 overflow-hidden cursor-pointer transition-luxury hover:golden-glow-subtle bg-gradient-to-br ${card?.gradient}`}
                  onHoverStart={() => setHoveredCard(card?.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                    rotateX: 5
                  }}
                  style={{
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <FloatingParticles count={card?.particles} cardId={card?.id} />
                  
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="text-center">
                      <motion.div 
                        className="w-16 h-16 mx-auto mb-4 glassmorphic rounded-2xl flex items-center justify-center"
                        whileHover={{ rotateY: 180 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon 
                          name={card?.icon} 
                          size={32} 
                          color="var(--color-accent)" 
                        />
                      </motion.div>
                      
                      <h3 className="font-headline text-xl font-semibold text-foreground mb-3">
                        {card?.title}
                      </h3>
                      
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {card?.description}
                      </p>
                    </div>
                    
                    <motion.div 
                      className="text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="ArrowRight"
                        iconPosition="right"
                        className="text-accent hover:text-accent/80 hover:bg-accent/10"
                      >
                        Explore
                      </Button>
                    </motion.div>
                  </div>
                  
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link to="/contact">
            <Button
              variant="default"
              size="lg"
              iconName="MessageCircle"
              iconPosition="left"
              className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle px-8 py-4"
            >
              Start Your Dream Consultation
            </Button>
          </Link>
        </motion.div>
      </div>
      {/* Background Ambient Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 })?.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-accent/30 rounded-full"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
            }}
            animate={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default InteractiveNavigation;
