import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RegionalVendorDirectory = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const categories = [
  { id: 'all', name: 'All Categories', icon: 'Grid3X3' },
  { id: 'priests', name: 'Priests & Pandits', icon: 'User' },
  { id: 'decorators', name: 'Traditional Decorators', icon: 'Palette' },
  { id: 'musicians', name: 'Cultural Musicians', icon: 'Music' },
  { id: 'dancers', name: 'Dance Performers', icon: 'Users' },
  { id: 'caterers', name: 'Traditional Caterers', icon: 'ChefHat' },
  { id: 'photographers', name: 'Cultural Photographers', icon: 'Camera' }];


  const locations = [
  { id: 'all', name: 'All Locations' },
  { id: 'bhubaneswar', name: 'Bhubaneswar' },
  { id: 'cuttack', name: 'Cuttack' },
  { id: 'puri', name: 'Puri' },
  { id: 'berhampur', name: 'Berhampur' },
  { id: 'rourkela', name: 'Rourkela' },
  { id: 'sambalpur', name: 'Sambalpur' }];


  const vendors = [
  {
    id: 1,
    name: "Pandit Rajesh Sharma",
    category: "priests",
    location: "bhubaneswar",
    specialization: "Traditional Wedding Ceremonies",
    experience: "25+ Years",
    languages: ["Odia", "Sanskrit", "Hindi"],
    rating: 4.9,
    reviews: 150,
    image: "https://images.unsplash.com/photo-1544208322-ce8e95fa7bb2",
    imageAlt: "Elderly Indian priest in traditional white dhoti and sacred thread performing religious ceremony",
    services: ["Wedding Rituals", "Sacred Thread Ceremony", "Griha Pravesh", "Festival Pujas"],
    contact: "+91 98765 43210",
    verified: true,
    description: "Expert in Vedic rituals with deep knowledge of Odia traditions and Sanskrit mantras."
  },
  {
    id: 2,
    name: "Kalinga Traditional Decorators",
    category: "decorators",
    location: "cuttack",
    specialization: "Temple & Wedding Decorations",
    experience: "15+ Years",
    languages: ["Odia", "Hindi", "English"],
    rating: 4.8,
    reviews: 200,
    image: "https://images.unsplash.com/photo-1733559983838-1a62b30eede4",
    imageAlt: "Ornate traditional Indian wedding mandap decorated with marigold flowers, silk drapes, and golden ornaments",
    services: ["Mandap Decoration", "Floral Arrangements", "Traditional Backdrops", "Lighting Setup"],
    contact: "+91 87654 32109",
    verified: true,
    description: "Specialists in authentic Odia wedding decorations using traditional materials and designs."
  },
  {
    id: 3,
    name: "Odissi Cultural Ensemble",
    category: "dancers",
    location: "bhubaneswar",
    specialization: "Classical & Folk Dance",
    experience: "20+ Years",
    languages: ["Odia", "Hindi", "English"],
    rating: 4.9,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1650749384599-af9321d35099",
    imageAlt: "Group of Odissi dancers in traditional costumes performing classical dance with graceful poses and expressions",
    services: ["Odissi Performance", "Folk Dance", "Cultural Programs", "Dance Workshops"],
    contact: "+91 76543 21098",
    verified: true,
    description: "Premier Odissi dance troupe performing authentic classical and folk dances for cultural events."
  },
  {
    id: 4,
    name: "Jagannath Traditional Caterers",
    category: "caterers",
    location: "puri",
    specialization: "Authentic Odia Cuisine",
    experience: "30+ Years",
    languages: ["Odia", "Hindi"],
    rating: 4.7,
    reviews: 300,
    image: "https://images.unsplash.com/photo-1704728233642-7a03de4e1e19",
    imageAlt: "Traditional Indian feast spread with authentic Odia dishes served on banana leaves with rice and curry",
    services: ["Wedding Feast", "Festival Meals", "Traditional Sweets", "Prasadam Preparation"],
    contact: "+91 65432 10987",
    verified: true,
    description: "Temple-style cooking with authentic Odia recipes passed down through generations."
  },
  {
    id: 5,
    name: "Konark Cultural Musicians",
    category: "musicians",
    location: "bhubaneswar",
    specialization: "Traditional & Devotional Music",
    experience: "18+ Years",
    languages: ["Odia", "Sanskrit", "Hindi"],
    rating: 4.8,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1594608599443-31a133b4bce9",
    imageAlt: "Traditional Indian musicians playing tabla, harmonium, and other classical instruments in cultural performance",
    services: ["Wedding Music", "Devotional Songs", "Classical Performances", "Folk Music"],
    contact: "+91 54321 09876",
    verified: true,
    description: "Expert musicians specializing in traditional Odia music and devotional compositions."
  },
  {
    id: 6,
    name: "Heritage Moments Photography",
    category: "photographers",
    location: "cuttack",
    specialization: "Cultural Event Photography",
    experience: "12+ Years",
    languages: ["Odia", "Hindi", "English"],
    rating: 4.9,
    reviews: 250,
    image: "https://images.unsplash.com/photo-1574017144578-85168ddb5040",
    imageAlt: "Professional photographer with camera capturing traditional Indian wedding ceremony moments",
    services: ["Wedding Photography", "Cultural Events", "Traditional Portraits", "Ceremony Documentation"],
    contact: "+91 43210 98765",
    verified: true,
    description: "Specialized in capturing the essence of traditional ceremonies and cultural celebrations."
  }];


  const filteredVendors = vendors?.filter((vendor) => {
    const categoryMatch = selectedCategory === 'all' || vendor?.category === selectedCategory;
    const locationMatch = selectedLocation === 'all' || vendor?.location === selectedLocation;
    return categoryMatch && locationMatch;
  });

  return (
    <section className="py-20 bg-gradient-to-b from-background to-charcoal">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <div className="inline-flex items-center px-4 py-2 rounded-full glassmorphic mb-6">
            <Icon name="MapPin" size={16} className="text-accent mr-2" />
            <span className="text-accent font-accent text-sm">Regional Network</span>
          </div>
          
          <h2 className="font-headline text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Trusted Cultural
            <span className="text-accent block">Vendor Directory</span>
          </h2>
          
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Connect with verified cultural specialists across Odisha who understand traditional ceremonies, regional customs, and authentic celebration requirements.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mb-12 space-y-6">
          {/* Category Filter */}
          <div>
            <h3 className="font-headline text-lg font-semibold text-foreground mb-4">Filter by Category</h3>
            <div className="flex flex-wrap gap-3">
              {categories?.map((category) =>
              <Button
                key={category?.id}
                variant={selectedCategory === category?.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category?.id)}
                iconName={category?.icon}
                iconPosition="left"
                className={selectedCategory === category?.id ?
                "bg-accent text-black" : "border-accent/30 text-accent hover:bg-accent hover:text-black"
                }>

                  {category?.name}
                </Button>
              )}
            </div>
          </div>

          {/* Location Filter */}
          <div>
            <h3 className="font-headline text-lg font-semibold text-foreground mb-4">Filter by Location</h3>
            <div className="flex flex-wrap gap-3">
              {locations?.map((location) =>
              <Button
                key={location?.id}
                variant={selectedLocation === location?.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLocation(location?.id)}
                className={selectedLocation === location?.id ?
                "bg-accent text-black" : "border-accent/30 text-accent hover:bg-accent hover:text-black"
                }>

                  {location?.name}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-muted-foreground">
            Showing <span className="text-accent font-medium">{filteredVendors?.length}</span> vendors
            {selectedCategory !== 'all' &&
            <span> in <span className="text-accent">{categories?.find((c) => c?.id === selectedCategory)?.name}</span></span>
            }
            {selectedLocation !== 'all' &&
            <span> in <span className="text-accent">{locations?.find((l) => l?.id === selectedLocation)?.name}</span></span>
            }
          </p>
        </div>

        {/* Vendor Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredVendors?.map((vendor, index) =>
          <motion.div
            key={vendor?.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glassmorphic rounded-2xl overflow-hidden golden-border hover:golden-glow-subtle transition-luxury group">

              <div className="relative h-48 overflow-hidden">
                <Image
                src={vendor?.image}
                alt={vendor?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-luxury" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {vendor?.verified &&
              <div className="absolute top-4 left-4 glassmorphic px-2 py-1 rounded-full flex items-center gap-1">
                    <Icon name="CheckCircle" size={14} className="text-accent" />
                    <span className="text-xs text-accent font-medium">Verified</span>
                  </div>
              }
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Icon name="Star" size={14} className="text-accent" />
                      <span className="text-sm font-medium text-foreground">{vendor?.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({vendor?.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-headline text-lg font-bold text-foreground group-hover:text-accent transition-luxury">
                      {vendor?.name}
                    </h3>
                    <p className="text-sm text-accent font-medium">{vendor?.specialization}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Experience</div>
                    <div className="text-sm font-medium text-accent">{vendor?.experience}</div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {vendor?.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div>
                    <span className="text-xs text-muted-foreground mb-1 block">Services:</span>
                    <div className="flex flex-wrap gap-1">
                      {vendor?.services?.slice(0, 2)?.map((service, index) =>
                    <span
                      key={index}
                      className="text-xs px-2 py-1 glassmorphic rounded-full text-accent">

                          {service}
                        </span>
                    )}
                      {vendor?.services?.length > 2 &&
                    <span className="text-xs px-2 py-1 glassmorphic rounded-full text-muted-foreground">
                          +{vendor?.services?.length - 2} more
                        </span>
                    }
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <Icon name="MapPin" size={12} className="text-accent" />
                      <span className="text-muted-foreground capitalize">{vendor?.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Globe" size={12} className="text-accent" />
                      <span className="text-muted-foreground">{vendor?.languages?.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                  variant="outline"
                  size="sm"
                  iconName="Phone"
                  iconPosition="left"
                  className="flex-1 border-accent/30 text-accent hover:bg-accent hover:text-black text-xs">

                    Call
                  </Button>
                  <Button
                  variant="default"
                  size="sm"
                  iconName="MessageCircle"
                  iconPosition="left"
                  className="flex-1 bg-accent text-black hover:bg-accent/90 text-xs">

                    WhatsApp
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {filteredVendors?.length === 0 &&
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16">

            <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="font-headline text-xl font-semibold text-foreground mb-2">No vendors found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your filters to see more results</p>
            <Button
            variant="outline"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedLocation('all');
            }}
            className="border-accent/30 text-accent hover:bg-accent hover:text-black">

              Clear Filters
            </Button>
          </motion.div>
        }
      </div>
    </section>);

};

export default RegionalVendorDirectory;
