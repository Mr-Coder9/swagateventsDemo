import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ServiceCard from './components/ServiceCard';
import ServiceFilter from './components/ServiceFilter';
import ServiceModal from './components/ServiceModal';
import PricingCalculator from './components/PricingCalculator';
import ServiceComparison from './components/ServiceComparison';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [filteredServices, setFilteredServices] = useState([]);

  // Mock Services Data
  const services = [
  {
    id: 1,
    title: "Luxury Wedding Planning",
    category: "wedding",
    description: "Complete luxury wedding planning with premium venues, world-class decoration, and personalized coordination for your dream celebration.",
    fullDescription: `Transform your wedding dreams into an extraordinary reality with our luxury wedding planning service. We specialize in creating bespoke celebrations that reflect your unique love story while incorporating traditional Odisha customs and contemporary elegance.\n\nOur comprehensive service includes venue selection from premium locations, custom decoration design, vendor coordination, timeline management, and day-of coordination to ensure your special day is flawless.`,
    image: "https://images.unsplash.com/photo-1566231900271-8b6bcb8baea8",
    imageAlt: "Elegant outdoor wedding ceremony with white floral arch and golden sunset lighting in luxury garden venue",
    icon: "Crown",
    startingPrice: "₹5,00,000",
    isPopular: true,
    features: [
    "Premium venue selection and booking",
    "Custom decoration and floral design",
    "Professional wedding coordination team",
    "Vendor management and quality control",
    "Traditional ceremony planning",
    "Guest accommodation assistance",
    "Wedding timeline and logistics",
    "Emergency day-of support"],

    packages: [
    {
      name: "Essential Luxury",
      price: "₹5,00,000",
      description: "Complete planning with premium venues and decoration"
    },
    {
      name: "Royal Experience",
      price: "₹10,00,000",
      description: "Luxury planning with additional services and premium vendors"
    },
    {
      name: "Maharaja Package",
      price: "₹20,00,000",
      description: "Ultimate luxury with destination options and celebrity-level service"
    }]

  },
  {
    id: 2,
    title: "Corporate Event Management",
    category: "corporate",
    description: "Professional corporate event planning for conferences, product launches, team building, and business celebrations with seamless execution.",
    fullDescription: `Elevate your corporate events with our professional management services designed to enhance your brand image and achieve business objectives. From intimate board meetings to large-scale conferences, we deliver exceptional experiences.\n\nOur corporate expertise includes venue sourcing, audio-visual setup, catering coordination, speaker management, branding integration, and post-event analytics to measure success and ROI.`,
    image: "https://images.unsplash.com/photo-1710367645778-ac2f2e35c02f",
    imageAlt: "Modern corporate conference hall with professional lighting, branded stage setup, and business attendees in formal attire",
    icon: "Building2",
    startingPrice: "₹2,00,000",
    isPopular: false,
    features: [
    "Venue sourcing and negotiation",
    "Audio-visual equipment setup",
    "Professional catering services",
    "Speaker and entertainment booking",
    "Brand integration and signage",
    "Registration and guest management",
    "Live streaming and recording",
    "Post-event analytics and reporting"]

  },
  {
    id: 3,
    title: "Traditional Ceremony Planning",
    category: "traditional",
    description: "Authentic Odisha traditional ceremony planning with cultural expertise, ritual coordination, and heritage celebration services.",
    fullDescription: `Honor your cultural heritage with our specialized traditional ceremony planning that respects and celebrates Odisha's rich traditions. Our cultural experts ensure authentic rituals while creating memorable experiences.\n\nWe provide comprehensive traditional services including priest coordination, ritual item procurement, traditional decoration, cultural entertainment, authentic catering, and ceremony documentation to preserve precious memories.`,
    image: "https://images.unsplash.com/photo-1728348937755-eec5ca52c095",
    imageAlt: "Traditional Indian ceremony with ornate mandap decoration, marigold flowers, and cultural elements in authentic setting",
    icon: "Flower2",
    startingPrice: "₹1,50,000",
    isPopular: true,
    features: [
    "Cultural ceremony consultation",
    "Authentic ritual coordination",
    "Traditional decoration and mandap",
    "Priest and pandit arrangements",
    "Cultural entertainment booking",
    "Traditional catering menus",
    "Heritage photography services",
    "Ceremony documentation"]

  },
  {
    id: 4,
    title: "Destination Wedding Planning",
    category: "wedding",
    description: "Exotic destination wedding planning with travel coordination, venue management, and guest experience curation for unforgettable celebrations.",
    fullDescription: `Create magical memories with our destination wedding planning that transforms exotic locations into your personal paradise. We handle every detail from travel logistics to local vendor coordination.\n\nOur destination expertise includes location scouting, travel arrangements, accommodation booking, local vendor management, guest experience planning, and cultural integration to create truly unique celebrations.`,
    image: "https://images.unsplash.com/photo-1614341848372-bf0e9a0ac688",
    imageAlt: "Beachside wedding ceremony with tropical palm trees, ocean view, and elegant white decoration setup at sunset",
    icon: "Palmtree",
    startingPrice: "₹8,00,000",
    isPopular: false,
    features: [
    "Destination venue selection",
    "Travel and accommodation coordination",
    "Local vendor partnerships",
    "Guest experience planning",
    "Cultural integration services",
    "Weather contingency planning",
    "International logistics support",
    "Multi-day event coordination"]

  },
  {
    id: 5,
    title: "Birthday Party Planning",
    category: "celebration",
    description: "Creative birthday party planning with themed decoration, entertainment coordination, and memorable celebration experiences for all ages.",
    fullDescription: `Celebrate life's special milestones with our creative birthday party planning that brings joy and excitement to every age group. From children's themed parties to elegant adult celebrations.\n\nOur birthday services include theme development, venue decoration, entertainment booking, catering coordination, photography services, and activity planning to create unforgettable birthday memories.`,
    image: "https://images.unsplash.com/photo-1613247415642-3f5797ee5777",
    imageAlt: "Colorful birthday party setup with balloons, themed decorations, cake table, and festive lighting in celebration venue",
    icon: "Gift",
    startingPrice: "₹75,000",
    isPopular: true,
    features: [
    "Custom theme development",
    "Age-appropriate entertainment",
    "Themed decoration and setup",
    "Birthday cake and catering",
    "Photography and videography",
    "Activity and game coordination",
    "Party favor arrangements",
    "Cleanup and breakdown services"]

  },
  {
    id: 6,
    title: "Anniversary Celebration",
    category: "celebration",
    description: "Romantic anniversary celebration planning with intimate settings, personalized touches, and memorable experiences for couples.",
    fullDescription: `Celebrate your love story with our romantic anniversary planning that creates intimate and meaningful experiences. We specialize in personalized celebrations that honor your journey together.\n\nOur anniversary services include romantic venue selection, personalized decoration, intimate dining experiences, memory lane displays, entertainment coordination, and keepsake creation for lasting memories.`,
    image: "https://images.unsplash.com/photo-1680956987334-f068594ad200",
    imageAlt: "Romantic anniversary dinner setup with candlelight, rose petals, elegant table setting, and intimate ambiance",
    icon: "Heart",
    startingPrice: "₹1,00,000",
    isPopular: false,
    features: [
    "Romantic venue selection",
    "Personalized decoration themes",
    "Intimate dining experiences",
    "Memory lane photo displays",
    "Live music and entertainment",
    "Custom anniversary gifts",
    "Professional photography",
    "Surprise element coordination"]

  },
  {
    id: 7,
    title: "Product Launch Events",
    category: "corporate",
    description: "Strategic product launch event planning with brand activation, media coordination, and audience engagement for maximum impact.",
    fullDescription: `Launch your products with maximum impact through our strategic event planning that combines brand storytelling with audience engagement. We create buzz-worthy launches that drive business results.\n\nOur launch expertise includes venue branding, media coordination, influencer management, product demonstration setup, audience engagement activities, and post-launch follow-up strategies.`,
    image: "https://images.unsplash.com/photo-1726179205333-2007ae6418d2",
    imageAlt: "Modern product launch event with branded stage, professional lighting, audience seating, and corporate presentation setup",
    icon: "Rocket",
    startingPrice: "₹3,00,000",
    isPopular: false,
    features: [
    "Strategic event planning",
    "Brand activation and setup",
    "Media and press coordination",
    "Influencer and VIP management",
    "Product demonstration areas",
    "Audience engagement activities",
    "Live streaming and coverage",
    "Post-launch analytics"]

  },
  {
    id: 8,
    title: "Budget-Friendly Celebrations",
    category: "budget",
    description: "Affordable celebration planning with creative solutions, cost-effective vendors, and maximum value for memorable events on any budget.",
    fullDescription: `Create beautiful celebrations without breaking the bank with our budget-friendly planning that maximizes value through creative solutions and smart vendor partnerships.\n\nOur budget services include cost-effective venue options, DIY decoration guidance, affordable vendor networks, creative menu planning, and smart resource allocation to deliver exceptional value.`,
    image: "https://images.unsplash.com/photo-1694313271770-aaa9160a9991",
    imageAlt: "Charming budget-friendly celebration with creative DIY decorations, string lights, and intimate gathering setup",
    icon: "DollarSign",
    startingPrice: "₹50,000",
    isPopular: true,
    features: [
    "Budget optimization strategies",
    "Cost-effective venue options",
    "DIY decoration guidance",
    "Affordable vendor networks",
    "Creative menu planning",
    "Smart resource allocation",
    "Value-maximizing solutions",
    "Transparent pricing structure"]

  }];


  const categories = [
  { value: 'all', label: 'All Services' },
  { value: 'wedding', label: 'Weddings' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'celebration', label: 'Celebrations' },
  { value: 'budget', label: 'Budget-Friendly' }];


  // Filter and sort services
  useEffect(() => {
    let filtered = services;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered?.filter((service) => service?.category === activeCategory);
    }

    // Filter by price range
    if (priceRange !== 'all') {
      filtered = filtered?.filter((service) => {
        const price = parseInt(service?.startingPrice?.replace(/[₹,]/g, ''));
        switch (priceRange) {
          case 'budget':
            return price >= 50000 && price <= 200000;
          case 'premium':
            return price > 200000 && price <= 1000000;
          case 'luxury':
            return price > 1000000;
          default:
            return true;
        }
      });
    }

    // Sort services
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return parseInt(a?.startingPrice?.replace(/[₹,]/g, '')) - parseInt(b?.startingPrice?.replace(/[₹,]/g, ''));
        case 'price-high':
          return parseInt(b?.startingPrice?.replace(/[₹,]/g, '')) - parseInt(a?.startingPrice?.replace(/[₹,]/g, ''));
        case 'newest':
          return b?.id - a?.id;
        case 'popular':
        default:
          return b?.isPopular - a?.isPopular;
      }
    });

    setFilteredServices(filtered);
  }, [activeCategory, priceRange, sortBy]);

  const handleLearnMore = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const handleGetQuote = (service) => {
    setSelectedService(service);
    setShowCalculator(true);
  };

  const handleQuoteSubmit = (quoteData) => {
    const message = encodeURIComponent(`Hi! I'm interested in ${quoteData?.selectedService}. Here are my requirements:\n\nEvent Type: ${quoteData?.eventType}\nGuests: ${quoteData?.guestCount}\nDuration: ${quoteData?.duration} days\nVenue: ${quoteData?.venue}\nEstimated Budget: ₹${quoteData?.estimatedPrice?.toLocaleString('en-IN')}\n\nCan we discuss this further?`);
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
    setShowCalculator(false);
  };

  return (
    <>
      <Helmet>
        <title>Premium Event Services | Swagat Events 3D - Luxury Wedding & Corporate Planning</title>
        <meta name="description" content="Explore our comprehensive event planning services including luxury weddings, corporate events, traditional ceremonies, and budget-friendly celebrations in Odisha." />
        <meta name="keywords" content="event planning services, luxury wedding planning, corporate events, traditional ceremonies, Odisha events, destination weddings" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card"></div>
          
          {/* Floating Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)]?.map((_, i) =>
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="absolute w-2 h-2 bg-accent rounded-full golden-glow" />

            )}
          </div>

          <div className="relative container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto">

              <h1 className="font-headline text-5xl lg:text-7xl font-bold text-foreground mb-6">
                Our Premium
                <span className="text-accent block">Event Services</span>
              </h1>
              <p className="font-body text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                From luxury weddings to corporate events, we create extraordinary experiences that transform your vision into unforgettable memories with cultural authenticity and modern elegance.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => setShowComparison(!showComparison)}
                  iconName="GitCompare"
                  iconPosition="left"
                  className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle">

                  Compare Services
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    const message = encodeURIComponent("Hi! I'd like to discuss my event planning needs with Swagat Events 3D");
                    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                  }}
                  iconName="MessageCircle"
                  iconPosition="left"
                  className="border-accent/30 text-accent hover:bg-accent hover:text-black">

                  Free Consultation
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Service Comparison Section */}
        {showComparison &&
        <section className="py-16">
            <div className="container mx-auto px-4">
              <ServiceComparison
              services={services}
              onSelectService={(service) => {
                setSelectedService(service);
                setShowModal(true);
              }} />

            </div>
          </section>
        }

        {/* Filter Section */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <ServiceFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              sortBy={sortBy}
              onSortChange={setSortBy} />

          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {filteredServices?.length > 0 ?
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredServices?.map((service, index) =>
              <ServiceCard
                key={service?.id}
                service={service}
                index={index}
                onLearnMore={handleLearnMore}
                onGetQuote={handleGetQuote} />

              )}
              </div> :

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16">

                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon name="Search" size={32} color="var(--color-accent)" />
                </div>
                <h3 className="font-headline text-2xl font-semibold text-foreground mb-4">
                  No Services Found
                </h3>
                <p className="font-body text-muted-foreground mb-6">
                  Try adjusting your filters to see more services
                </p>
                <Button
                variant="outline"
                onClick={() => {
                  setActiveCategory('all');
                  setPriceRange('all');
                  setSortBy('popular');
                }}
                className="border-accent/30 text-accent hover:bg-accent hover:text-black">

                  Reset Filters
                </Button>
              </motion.div>
            }
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-neon/10"></div>
          <div className="container mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto">

              <h2 className="font-headline text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Ready to Plan Your
                <span className="text-accent block">Dream Event?</span>
              </h2>
              <p className="font-body text-xl text-muted-foreground mb-8">
                Let our expert team transform your vision into an extraordinary celebration that exceeds your expectations.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => setShowCalculator(true)}
                  iconName="Calculator"
                  iconPosition="left"
                  className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold golden-glow-subtle">

                  Get Price Estimate
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    const message = encodeURIComponent("Hi! I'd like to schedule a consultation to discuss my event planning needs");
                    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                  }}
                  iconName="Calendar"
                  iconPosition="left"
                  className="border-accent/30 text-accent hover:bg-accent hover:text-black">

                  Schedule Consultation
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Service Modal */}
        <ServiceModal
          service={selectedService}
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onGetQuote={handleGetQuote} />


        {/* Pricing Calculator Modal */}
        {showCalculator &&
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <PricingCalculator
              selectedService={selectedService}
              onClose={() => setShowCalculator(false)}
              onGetQuote={handleQuoteSubmit} />

            </div>
          </div>
        }
      </div>
    </>);

};

export default ServicesPage;
