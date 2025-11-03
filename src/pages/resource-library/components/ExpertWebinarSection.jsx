import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ExpertWebinarSection = () => {
  const [selectedWebinar, setSelectedWebinar] = useState(null);

  const webinars = [
  {
    id: 1,
    title: "Modern Wedding Trends 2025: What\'s Hot & What\'s Not",
    expert: "Priya Sharma",
    expertTitle: "Celebrity Wedding Designer",
    expertImage: "https://images.unsplash.com/photo-1700560970703-82fd3150d5ac",
    expertImageAlt: "Professional headshot of Indian woman with long black hair in elegant white blazer",
    date: "November 15, 2024",
    time: "7:00 PM IST",
    duration: "90 minutes",
    attendees: 1250,
    isLive: false,
    isUpcoming: true,
    topics: [
    "Sustainable wedding decor trends",
    "Color palettes for 2025 weddings",
    "Minimalist vs maximalist approaches",
    "Technology integration in ceremonies"],

    description: `Join India's leading wedding designer as she reveals the hottest trends shaping 2025 weddings. From sustainable decor solutions to innovative color combinations, discover what will make your celebration truly unforgettable.`,
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a",
    imageAlt: "Elegant wedding ceremony setup with modern floral arrangements and golden lighting"
  },
  {
    id: 2,
    title: "Odisha Cultural Weddings: Traditions Meet Modern Elegance",
    expert: "Dr. Rajesh Panda",
    expertTitle: "Cultural Heritage Specialist",
    expertImage: "https://images.unsplash.com/photo-1652367855368-2d45ba115b87",
    expertImageAlt: "Professional portrait of middle-aged Indian man with beard in traditional kurta",
    date: "November 22, 2024",
    time: "6:30 PM IST",
    duration: "120 minutes",
    attendees: 890,
    isLive: false,
    isUpcoming: true,
    topics: [
    "Traditional Odisha wedding rituals",
    "Modern interpretations of customs",
    "Authentic decor and styling tips",
    "Regional cuisine integration"],

    description: `Explore the rich heritage of Odisha weddings with our cultural expert. Learn how to honor traditional customs while incorporating contemporary elements for a celebration that respects the past and embraces the future.`,
    image: "https://images.unsplash.com/photo-1728348937755-eec5ca52c095",
    imageAlt: "Traditional Indian wedding ceremony with ornate decorations and cultural elements"
  },
  {
    id: 3,
    title: "Budget-Friendly Luxury: Creating Premium Experiences on Any Budget",
    expert: "Meera Gupta",
    expertTitle: "Event Planning Strategist",
    expertImage: "https://images.unsplash.com/photo-1734456611474-13245d164868",
    expertImageAlt: "Confident businesswoman with shoulder-length hair in professional navy suit",
    date: "November 8, 2024",
    time: "8:00 PM IST",
    duration: "75 minutes",
    attendees: 2100,
    isLive: false,
    isUpcoming: false,
    topics: [
    "Smart budget allocation strategies",
    "DIY luxury decor solutions",
    "Vendor negotiation techniques",
    "Cost-effective premium alternatives"],

    description: `Discover the secrets to creating luxurious wedding experiences without breaking the bank. Our expert shares proven strategies for maximizing impact while minimizing costs, ensuring your dream wedding remains within reach.`,
    image: "https://images.unsplash.com/photo-1702026008047-a3546b698322",
    imageAlt: "Elegant wedding reception with budget-friendly luxury decorations and ambient lighting"
  }];


  const handleRegister = (webinar) => {
    setSelectedWebinar(webinar);
    // Simulate registration process
    setTimeout(() => {
      setSelectedWebinar(null);
    }, 2000);
  };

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mb-16">

      <div className="text-center mb-12">
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center space-x-2 mb-4">

          <Icon name="Video" size={24} color="var(--color-accent)" />
          <span className="text-accent font-cta font-semibold text-sm uppercase tracking-wider">
            Expert Webinars
          </span>
        </motion.div>
        
        <motion.h2
          variants={itemVariants}
          className="font-headline text-3xl lg:text-4xl font-bold text-foreground mb-4">

          Learn from Industry Experts
        </motion.h2>
        
        <motion.p
          variants={itemVariants}
          className="text-muted-foreground text-lg max-w-2xl mx-auto">

          Join our exclusive webinar series featuring renowned wedding planners, cultural specialists, and design experts sharing their insights and expertise.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {webinars?.map((webinar, index) =>
        <motion.div
          key={webinar?.id}
          variants={itemVariants}
          whileHover={{ y: -8 }}
          className="group glassmorphic rounded-2xl overflow-hidden transition-luxury hover:golden-glow">

            {/* Webinar Image */}
            <div className="relative h-48 overflow-hidden">
              <Image
              src={webinar?.image}
              alt={webinar?.imageAlt}
              className="w-full h-full object-cover transition-luxury group-hover:scale-110" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-cta font-semibold ${
              webinar?.isLive ? 'bg-red-500 text-white animate-pulse' : webinar?.isUpcoming ? 'bg-accent text-black' : 'bg-muted text-muted-foreground'}`
              }>
                  {webinar?.isLive ? 'LIVE NOW' : webinar?.isUpcoming ? 'UPCOMING' : 'RECORDED'}
                </span>
              </div>

              {/* Duration */}
              <div className="absolute top-4 right-4 bg-black/60 text-white px-2 py-1 rounded text-xs">
                {webinar?.duration}
              </div>

              {/* Attendees */}
              <div className="absolute bottom-4 left-4 flex items-center space-x-1 text-white">
                <Icon name="Users" size={14} />
                <span className="text-xs font-medium">{webinar?.attendees} registered</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-headline text-lg font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-luxury">
                {webinar?.title}
              </h3>

              {/* Expert Info */}
              <div className="flex items-center space-x-3 mb-4">
                <Image
                src={webinar?.expertImage}
                alt={webinar?.expertImageAlt}
                className="w-10 h-10 rounded-full object-cover" />

                <div>
                  <p className="font-cta font-semibold text-foreground text-sm">
                    {webinar?.expert}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {webinar?.expertTitle}
                  </p>
                </div>
              </div>

              {/* Date & Time */}
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={14} />
                  <span>{webinar?.date}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{webinar?.time}</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {webinar?.description}
              </p>

              {/* Topics */}
              <div className="mb-6">
                <p className="text-xs font-cta font-semibold text-foreground mb-2">
                  What you'll learn:
                </p>
                <ul className="space-y-1">
                  {webinar?.topics?.slice(0, 3)?.map((topic, topicIndex) =>
                <li key={topicIndex} className="flex items-start space-x-2 text-xs text-muted-foreground">
                      <Icon name="Check" size={12} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                      <span>{topic}</span>
                    </li>
                )}
                  {webinar?.topics?.length > 3 &&
                <li className="text-xs text-accent">
                      +{webinar?.topics?.length - 3} more topics
                    </li>
                }
                </ul>
              </div>

              {/* Action Button */}
              <Button
              variant={webinar?.isUpcoming ? "default" : "outline"}
              size="sm"
              fullWidth
              onClick={() => handleRegister(webinar)}
              loading={selectedWebinar?.id === webinar?.id}
              iconName={webinar?.isLive ? "Play" : webinar?.isUpcoming ? "Calendar" : "PlayCircle"}
              iconPosition="left"
              className={webinar?.isUpcoming ?
              "bg-accent text-black hover:bg-accent/90" : "border-accent/30 text-accent hover:bg-accent hover:text-black"
              }>

                {webinar?.isLive ? 'Join Live' : webinar?.isUpcoming ? 'Register Free' : 'Watch Recording'}
              </Button>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-luxury pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-neon/5 rounded-2xl"></div>
            </div>
          </motion.div>
        )}
      </div>
      {/* View All Webinars */}
      <motion.div
        variants={itemVariants}
        className="text-center mt-12">

        <Button
          variant="outline"
          size="lg"
          iconName="Video"
          iconPosition="left"
          className="border-accent/30 text-accent hover:bg-accent hover:text-black px-8">

          View All Webinars
        </Button>
      </motion.div>
    </motion.section>);

};

export default ExpertWebinarSection;
