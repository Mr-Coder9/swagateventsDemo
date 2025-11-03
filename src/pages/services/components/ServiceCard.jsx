import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, index, onLearnMore, onGetQuote }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.02,
        rotateX: 5,
        rotateY: 5,
        z: 50
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group perspective-1000"
    >
      <div className="glassmorphic rounded-2xl overflow-hidden golden-border transition-luxury hover:golden-glow">
        {/* Service Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={service?.image}
            alt={service?.imageAlt}
            className="w-full h-full object-cover transition-luxury group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          
          {/* Price Badge */}
          <div className="absolute top-4 right-4">
            <div className="glassmorphic px-3 py-1 rounded-full">
              <span className="font-cta text-sm font-semibold text-accent">
                {service?.startingPrice}
              </span>
            </div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <div className="bg-neon/20 backdrop-blur-sm px-3 py-1 rounded-full border border-neon/30">
              <span className="font-body text-xs font-medium text-neon">
                {service?.category}
              </span>
            </div>
          </div>

          {/* Floating Particles */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)]?.map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: Math.random() * 200 - 100,
                    y: Math.random() * 200 - 100
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                  className="absolute w-2 h-2 bg-accent rounded-full golden-glow"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Service Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                <Icon name={service?.icon} size={16} color="var(--color-accent)" />
              </div>
              <h3 className="font-headline text-xl font-bold text-foreground">
                {service?.title}
              </h3>
            </div>
            {service?.isPopular && (
              <div className="bg-accent text-black px-2 py-1 rounded-full">
                <span className="font-body text-xs font-semibold">Popular</span>
              </div>
            )}
          </div>

          <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-3">
            {service?.description}
          </p>

          {/* Features List */}
          <div className="space-y-2 mb-6">
            {service?.features?.slice(0, 3)?.map((feature, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <Icon name="Check" size={14} color="var(--color-accent)" />
                <span className="font-body text-xs text-muted-foreground">
                  {feature}
                </span>
              </div>
            ))}
            {service?.features?.length > 3 && (
              <div className="flex items-center space-x-2">
                <Icon name="Plus" size={14} color="var(--color-accent)" />
                <span className="font-body text-xs text-accent">
                  +{service?.features?.length - 3} more features
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onLearnMore(service)}
              className="flex-1 border-accent/30 text-accent hover:bg-accent hover:text-black"
            >
              Learn More
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => onGetQuote(service)}
              className="flex-1 bg-accent text-black hover:bg-accent/90 font-cta font-semibold"
            >
              Get Quote
            </Button>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 rounded-2xl golden-glow pointer-events-none"
        />
      </div>
    </motion.div>
  );
};

export default ServiceCard;
