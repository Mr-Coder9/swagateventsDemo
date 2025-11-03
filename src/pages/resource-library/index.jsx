import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ResourceCard from './components/ResourceCard';
import CategoryFilter from './components/CategoryFilter';
import SearchBar from './components/SearchBar';
import TrendingSection from './components/TrendingSection';
import NewsletterSection from './components/NewsletterSection';
import ExpertWebinarSection from './components/ExpertWebinarSection';

const ResourceLibrary = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for resources
  const mockResources = [
  {
    id: 1,
    title: "Complete Wedding Planning Timeline: 12-Month Comprehensive Guide",
    description: `A detailed month-by-month breakdown of everything you need to do to plan your perfect wedding. From venue booking to final day preparations, this guide covers every essential task with expert tips and insider secrets.`,
    type: "guide",
    category: "planning",
    image: "https://images.unsplash.com/photo-1586282391144-f34eebb7498d",
    imageAlt: "Elegant wedding planning materials with timeline charts and checklists on marble surface",
    isPremium: false,
    downloads: 15420,
    rating: 4.9,
    readTime: "45 min read",
    pages: 28,
    tags: ["Timeline", "Planning", "Checklist", "Budget", "Vendors"],
    author: "Swagat Events Team",
    publishedDate: "2024-10-15"
  },
  {
    id: 2,
    title: "Budget Wedding Planner: Create Luxury on Any Budget",
    description: `Learn how to create a stunning wedding experience without overspending. This comprehensive guide includes budget calculators, cost-saving tips, and strategies for maximizing impact while minimizing expenses.`,
    type: "template",
    category: "budget",
    image: "https://images.unsplash.com/photo-1652422485224-102f6784c149",
    imageAlt: "Wedding budget planning spreadsheet with calculator and financial documents",
    isPremium: true,
    downloads: 8930,
    rating: 4.8,
    readTime: "30 min read",
    pages: 22,
    tags: ["Budget", "Cost-Saving", "Calculator", "Planning", "Tips"],
    author: "Financial Planning Expert",
    publishedDate: "2024-10-20"
  },
  {
    id: 3,
    title: "Odisha Traditional Wedding Ceremony Guide",
    description: `Comprehensive guide to traditional Odisha wedding customs, rituals, and ceremonies. Understand the cultural significance of each tradition and learn how to incorporate them into modern celebrations.`,
    type: "guide",
    category: "cultural",
    image: "https://images.unsplash.com/photo-1728348937755-eec5ca52c095",
    imageAlt: "Traditional Odisha wedding ceremony with ornate decorations and cultural rituals",
    isPremium: false,
    downloads: 6750,
    rating: 4.9,
    readTime: "60 min read",
    pages: 35,
    tags: ["Odisha", "Traditional", "Rituals", "Culture", "Ceremonies"],
    author: "Cultural Heritage Specialist",
    publishedDate: "2024-10-10"
  },
  {
    id: 4,
    title: "Wedding Vendor Selection Checklist & Comparison Sheet",
    description: `Streamline your vendor selection process with our comprehensive checklist and comparison templates. Evaluate photographers, caterers, decorators, and more with confidence.`,
    type: "checklist",
    category: "vendors",
    image: "https://images.unsplash.com/photo-1719765868011-68a88e7db83d",
    imageAlt: "Wedding vendor meeting with contracts and comparison sheets on conference table",
    isPremium: false,
    downloads: 12340,
    rating: 4.7,
    readTime: "20 min read",
    pages: 15,
    tags: ["Vendors", "Comparison", "Selection", "Contracts", "Evaluation"],
    author: "Vendor Relations Expert",
    publishedDate: "2024-10-25"
  },
  {
    id: 5,
    title: "2025 Wedding Color Palette Trends & Inspiration Guide",
    description: `Discover the hottest color combinations for 2025 weddings. From earthy neutrals to bold jewel tones, find the perfect palette that reflects your style and personality.`,
    type: "inspiration",
    category: "trends",
    image: "https://images.unsplash.com/photo-1529636798458-92182e662485",
    imageAlt: "Wedding color palette swatches with floral arrangements in trending 2025 colors",
    isPremium: true,
    downloads: 9870,
    rating: 4.8,
    readTime: "25 min read",
    pages: 18,
    tags: ["Colors", "Trends", "2025", "Inspiration", "Design"],
    author: "Design Trend Analyst",
    publishedDate: "2024-11-01"
  },
  {
    id: 6,
    title: "Guest List Management & RSVP Tracking System",
    description: `Efficiently manage your guest list with our comprehensive tracking system. Includes RSVP management, dietary restrictions tracking, and seating arrangement tools.`,
    type: "template",
    category: "planning",
    image: "https://images.unsplash.com/photo-1612285277683-38d3795a5c48",
    imageAlt: "Wedding guest list spreadsheet with RSVP tracking and seating chart planning",
    isPremium: false,
    downloads: 11250,
    rating: 4.6,
    readTime: "15 min read",
    pages: 12,
    tags: ["Guest List", "RSVP", "Management", "Tracking", "Organization"],
    author: "Event Coordination Specialist",
    publishedDate: "2024-10-18"
  }];


  const mockTrendingResources = [
  {
    id: 1,
    title: "Complete Wedding Planning Timeline: 12-Month Guide",
    description: "Month-by-month breakdown of wedding planning essentials",
    type: "guide",
    image: "https://images.unsplash.com/photo-1712903276040-c99b32a057eb",
    imageAlt: "Wedding planning timeline with monthly checklist and calendar",
    downloads: 15420,
    rating: 4.9,
    readTime: "45 min",
    tags: ["Timeline", "Planning", "Checklist"]
  },
  {
    id: 2,
    title: "2025 Wedding Color Palette Trends",
    description: "Hottest color combinations for modern weddings",
    type: "inspiration",
    image: "https://images.unsplash.com/photo-1529636798458-92182e662485",
    imageAlt: "Trending wedding color palette swatches with floral arrangements",
    downloads: 12340,
    rating: 4.8,
    readTime: "25 min",
    tags: ["Colors", "Trends", "Design"]
  },
  {
    id: 3,
    title: "Budget Wedding Planner Template",
    description: "Create luxury experiences on any budget",
    type: "template",
    image: "https://images.unsplash.com/photo-1632406896548-3d5e70c8f461",
    imageAlt: "Wedding budget planning spreadsheet with cost breakdown",
    downloads: 9870,
    rating: 4.7,
    readTime: "30 min",
    tags: ["Budget", "Planning", "Template"]
  }];


  const categories = [
  { id: 'all', name: 'All Resources', icon: 'Grid3X3', count: mockResources?.length },
  { id: 'planning', name: 'Planning Guides', icon: 'Calendar', count: 3 },
  { id: 'budget', name: 'Budget Tools', icon: 'DollarSign', count: 2 },
  { id: 'cultural', name: 'Cultural Ceremonies', icon: 'Heart', count: 1 },
  { id: 'vendors', name: 'Vendor Selection', icon: 'Users', count: 1 },
  { id: 'trends', name: 'Design Trends', icon: 'Palette', count: 1 }];


  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setResources(mockResources);
      setFilteredResources(mockResources);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    filterResources();
  }, [activeCategory, searchQuery, resources]);

  const filterResources = () => {
    let filtered = resources;

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered?.filter((resource) => resource?.category === activeCategory);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered?.filter((resource) =>
      resource?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      resource?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      resource?.tags?.some((tag) => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    setFilteredResources(filtered);
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterToggle = () => {
    setShowFilters(!showFilters);
  };

  const handleResourceDownload = (resource) => {
    // Simulate download
    console.log('Downloading:', resource?.title);
    // In real app, this would trigger actual download
  };

  const handleResourceView = (resource) => {
    // Simulate preview
    console.log('Viewing:', resource?.title);
    // In real app, this would open preview modal
  };

  const handleResourceClick = (resource) => {
    console.log('Clicked resource:', resource?.title);
    // In real app, this would navigate to resource detail page
  };

  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      <Helmet>
        <title>Resource Library - Wedding Planning Guides & Templates | Swagat Events 3D</title>
        <meta name="description" content="Access comprehensive wedding planning guides, budget templates, cultural ceremony information, and expert insights. Free and premium resources for your dream wedding planning." />
        <meta name="keywords" content="wedding planning guides, wedding templates, budget planning, cultural ceremonies, wedding checklists, Odisha weddings" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <motion.section
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="pt-24 pb-16 px-4 lg:px-8">

          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center space-x-2 mb-6">

              <Icon name="BookOpen" size={28} color="var(--color-accent)" />
              <span className="text-accent font-cta font-semibold text-sm uppercase tracking-wider">
                Resource Library
              </span>
            </motion.div>
            
            <motion.h1
              variants={itemVariants}
              className="font-headline text-4xl lg:text-6xl font-bold text-foreground mb-6">

              Your Complete Wedding
              <span className="text-accent"> Planning Hub</span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-lg lg:text-xl max-w-3xl mx-auto mb-8">

              Access expert guides, comprehensive checklists, budget templates, and cultural ceremony insights. Everything you need to plan your dream wedding with confidence and ease.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center">

              <Button
                variant="default"
                size="lg"
                iconName="Download"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold px-8">

                Download Free Starter Kit
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Play"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent hover:text-black px-8">

                Watch Planning Tutorial
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">

              {[
              { number: "50+", label: "Planning Guides" },
              { number: "25+", label: "Templates & Tools" },
              { number: "100K+", label: "Downloads" },
              { number: "4.9★", label: "Average Rating" }]?.
              map((stat, index) =>
              <div key={index} className="text-center">
                  <div className="font-headline text-2xl lg:text-3xl font-bold text-accent mb-2">
                    {stat?.number}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {stat?.label}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
          {/* Trending Resources */}
          <TrendingSection
            trendingResources={mockTrendingResources}
            onResourceClick={handleResourceClick} />


          {/* Search and Filters */}
          <SearchBar
            onSearch={handleSearch}
            onFilterToggle={handleFilterToggle}
            activeFilters={activeFilters} />


          {/* Category Filters */}
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange} />


          {/* Resources Grid */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}>

            {isLoading ?
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)]?.map((_, index) =>
              <div key={index} className="glassmorphic rounded-2xl p-6 animate-pulse">
                    <div className="h-48 bg-muted rounded-xl mb-4"></div>
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
                    <div className="flex space-x-2">
                      <div className="h-8 bg-muted rounded flex-1"></div>
                      <div className="h-8 bg-muted rounded flex-1"></div>
                    </div>
                  </div>
              )}
              </div> :
            filteredResources?.length > 0 ?
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources?.map((resource, index) =>
              <ResourceCard
                key={resource?.id}
                resource={resource}
                index={index}
                onDownload={handleResourceDownload}
                onView={handleResourceView} />

              )}
              </div> :

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16">

                <Icon name="Search" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
                  No resources found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="border-accent/30 text-accent hover:bg-accent hover:text-black">

                  Clear Filters
                </Button>
              </motion.div>
            }
          </motion.section>

          {/* Load More */}
          {filteredResources?.length > 0 &&
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12">

              <Button
              variant="outline"
              size="lg"
              iconName="ChevronDown"
              iconPosition="right"
              className="border-accent/30 text-accent hover:bg-accent hover:text-black px-8">

                Load More Resources
              </Button>
            </motion.div>
          }

          {/* Expert Webinars */}
          <ExpertWebinarSection />

          {/* Newsletter Subscription */}
          <NewsletterSection />
        </div>

        {/* Floating WhatsApp Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
          className="fixed bottom-6 right-6 z-50 lg:hidden">

          <Button
            variant="default"
            size="icon"
            onClick={() => {
              const message = encodeURIComponent("Hi! I'd like to access premium wedding planning resources from Swagat Events 3D");
              window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
            }}
            className="w-14 h-14 rounded-full bg-accent text-black hover:bg-accent/90 golden-glow animate-pulse-golden">

            <Icon name="MessageCircle" size={24} />
          </Button>
        </motion.div>
      </div>
    </>);

};

export default ResourceLibrary;
