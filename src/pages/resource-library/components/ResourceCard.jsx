import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ResourceCard = ({ resource, index, onDownload, onView }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        delay: index * 0.1,
        ease: "easeOut"
      }
    }
  };

  const handleDownload = () => {
    onDownload(resource);
  };

  const handleView = () => {
    onView(resource);
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative glassmorphic rounded-2xl overflow-hidden transition-luxury hover:golden-glow"
    >
      {/* Resource Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={resource?.image}
          alt={resource?.imageAlt}
          className="w-full h-full object-cover transition-luxury group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Resource Type Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-cta font-semibold ${
            resource?.type === 'guide' ? 'bg-accent text-black' :
            resource?.type === 'checklist' ? 'bg-success text-black' :
            resource?.type === 'template'? 'bg-neon text-white' : 'bg-warning text-black'
          }`}>
            {resource?.type?.charAt(0)?.toUpperCase() + resource?.type?.slice(1)}
          </span>
        </div>

        {/* Premium Badge */}
        {resource?.isPremium && (
          <div className="absolute top-4 right-4">
            <div className="flex items-center space-x-1 bg-accent/90 text-black px-2 py-1 rounded-full">
              <Icon name="Crown" size={12} />
              <span className="text-xs font-semibold">Premium</span>
            </div>
          </div>
        )}

        {/* Download Count */}
        <div className="absolute bottom-4 left-4 flex items-center space-x-1 text-white/80">
          <Icon name="Download" size={14} />
          <span className="text-xs font-medium">{resource?.downloads}</span>
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-headline text-lg font-semibold text-foreground group-hover:text-accent transition-luxury line-clamp-2">
            {resource?.title}
          </h3>
          <div className="flex items-center space-x-1 text-accent ml-2">
            <Icon name="Star" size={14} fill="currentColor" />
            <span className="text-sm font-medium">{resource?.rating}</span>
          </div>
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {resource?.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {resource?.tags?.slice(0, 3)?.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-2 py-1 bg-card text-muted-foreground text-xs rounded-md border golden-border"
            >
              {tag}
            </span>
          ))}
          {resource?.tags?.length > 3 && (
            <span className="text-xs text-muted-foreground">
              +{resource?.tags?.length - 3} more
            </span>
          )}
        </div>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>{resource?.readTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="FileText" size={12} />
              <span>{resource?.pages} pages</span>
            </div>
          </div>
          <span className="text-accent font-medium">
            {resource?.isPremium ? 'Premium' : 'Free'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleView}
            iconName="Eye"
            iconPosition="left"
            className="flex-1 border-accent/30 text-accent hover:bg-accent hover:text-black"
          >
            Preview
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleDownload}
            iconName="Download"
            iconPosition="left"
            className="flex-1 bg-accent text-black hover:bg-accent/90"
          >
            Download
          </Button>
        </div>
      </div>
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-luxury pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-neon/5 rounded-2xl"></div>
      </div>
    </motion.div>
  );
};

export default ResourceCard;
