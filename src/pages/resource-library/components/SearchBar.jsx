import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, onFilterToggle, activeFilters }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mb-8"
    >
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="relative">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <Input
              type="text"
              placeholder="Search guides, checklists, templates..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-12 pr-12 h-12 glassmorphic border-accent/20 focus:border-accent text-foreground placeholder:text-muted-foreground"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-accent transition-luxury"
              >
                <Icon name="X" size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Filter Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onFilterToggle}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-luxury ${
            activeFilters > 0
              ? 'bg-accent text-black golden-glow-subtle' :'glassmorphic text-foreground hover:bg-accent/10 hover:text-accent'
          }`}
        >
          <Icon 
            name="Filter" 
            size={18} 
            color={activeFilters > 0 ? 'black' : 'var(--color-accent)'} 
          />
          <span className="font-cta font-medium">Filters</span>
          {activeFilters > 0 && (
            <span className="bg-black/20 text-black text-xs px-2 py-0.5 rounded-full">
              {activeFilters}
            </span>
          )}
        </motion.button>

        {/* Sort Options */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground font-medium">Sort by:</span>
          <select className="bg-card border golden-border rounded-lg px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none transition-luxury">
            <option value="newest">Newest First</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="downloads">Most Downloaded</option>
          </select>
        </div>
      </div>
      {/* Search Results Count */}
      {searchQuery && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-sm text-muted-foreground"
        >
          <Icon name="Search" size={14} className="inline mr-2" />
          Showing results for "{searchQuery}"
        </motion.div>
      )}
    </motion.div>
  );
};

export default SearchBar;
