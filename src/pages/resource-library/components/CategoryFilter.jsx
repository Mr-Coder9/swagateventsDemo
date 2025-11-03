import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap gap-3 mb-8"
    >
      {categories?.map((category) => (
        <motion.button
          key={category?.id}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCategoryChange(category?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-luxury ${
            activeCategory === category?.id
              ? 'bg-accent text-black golden-glow-subtle' :'glassmorphic text-foreground hover:bg-accent/10 hover:text-accent'
          }`}
        >
          <Icon 
            name={category?.icon} 
            size={16} 
            color={activeCategory === category?.id ? 'black' : 'var(--color-accent)'} 
          />
          <span className="font-cta font-medium text-sm">{category?.name}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            activeCategory === category?.id
              ? 'bg-black/20 text-black' :'bg-accent/20 text-accent'
          }`}>
            {category?.count}
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
};

export default CategoryFilter;
