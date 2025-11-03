import React from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ServiceFilter = ({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  priceRange, 
  onPriceRangeChange,
  sortBy,
  onSortChange 
}) => {
  const priceRanges = [
    { value: 'all', label: 'All Budgets' },
    { value: 'budget', label: '₹50K - ₹2L' },
    { value: 'premium', label: '₹2L - ₹10L' },
    { value: 'luxury', label: '₹10L+' }
  ];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glassmorphic rounded-2xl p-6 mb-8 golden-border"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Categories */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <h3 className="font-headline text-lg font-semibold text-foreground">
            Filter Services:
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories?.map((category) => (
              <Button
                key={category?.value}
                variant={activeCategory === category?.value ? "default" : "outline"}
                size="sm"
                onClick={() => onCategoryChange(category?.value)}
                className={
                  activeCategory === category?.value
                    ? "bg-accent text-black hover:bg-accent/90" :"border-accent/30 text-accent hover:bg-accent hover:text-black"
                }
              >
                {category?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Price Range & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Price Range */}
          <div className="flex items-center space-x-2">
            <Icon name="DollarSign" size={16} color="var(--color-accent)" />
            <select
              value={priceRange}
              onChange={(e) => onPriceRangeChange(e?.target?.value)}
              className="bg-card border border-accent/30 rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {priceRanges?.map((range) => (
                <option key={range?.value} value={range?.value}>
                  {range?.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <Icon name="ArrowUpDown" size={16} color="var(--color-accent)" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e?.target?.value)}
              className="bg-card border border-accent/30 rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {sortOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceFilter;
