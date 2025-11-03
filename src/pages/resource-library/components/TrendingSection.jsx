import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrendingSection = ({ trendingResources, onResourceClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mb-16"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-headline text-3xl font-bold text-foreground mb-2">
            Trending Resources
          </h2>
          <p className="text-muted-foreground">
            Most popular guides and templates this month
          </p>
        </div>
        <Button
          variant="outline"
          iconName="TrendingUp"
          iconPosition="left"
          className="border-accent/30 text-accent hover:bg-accent hover:text-black"
        >
          View All Trends
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trendingResources?.map((resource, index) => (
          <motion.div
            key={resource?.id}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => onResourceClick(resource)}
            className="group glassmorphic rounded-xl overflow-hidden cursor-pointer transition-luxury hover:golden-glow"
          >
            <div className="relative h-32 overflow-hidden">
              <Image
                src={resource?.image}
                alt={resource?.imageAlt}
                className="w-full h-full object-cover transition-luxury group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              {/* Trending Badge */}
              <div className="absolute top-3 left-3">
                <div className="flex items-center space-x-1 bg-accent text-black px-2 py-1 rounded-full">
                  <Icon name="TrendingUp" size={12} />
                  <span className="text-xs font-semibold">#{index + 1}</span>
                </div>
              </div>

              {/* Download Count */}
              <div className="absolute bottom-3 right-3 flex items-center space-x-1 text-white">
                <Icon name="Download" size={14} />
                <span className="text-xs font-medium">{resource?.downloads}</span>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-headline text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-accent transition-luxury">
                {resource?.title}
              </h3>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} fill="var(--color-accent)" color="var(--color-accent)" />
                    <span>{resource?.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{resource?.readTime}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  resource?.type === 'guide' ? 'bg-accent/20 text-accent' :
                  resource?.type === 'checklist'? 'bg-success/20 text-success' : 'bg-neon/20 text-neon'
                }`}>
                  {resource?.type}
                </span>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {resource?.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {resource?.tags?.slice(0, 2)?.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-card text-muted-foreground text-xs rounded border golden-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  className="text-accent group-hover:translate-x-1 transition-luxury" 
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default TrendingSection;
