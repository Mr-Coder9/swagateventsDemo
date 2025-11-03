import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PortfolioGallery = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const portfolioProjects = [
  {
    id: 'royal-wedding-bhubaneswar',
    title: 'Royal Wedding Celebration',
    location: 'Bhubaneswar, Odisha',
    category: 'Luxury Wedding',
    description: `A magnificent 3-day wedding celebration combining traditional Odia customs with contemporary luxury.\n\nFeatured elaborate mandap decorations, cultural performances, and a guest list of 800+ attendees with seamless coordination across multiple venues.`,
    image: "https://images.unsplash.com/photo-1708606811579-23b18fc48007",
    imageAlt: 'Luxurious Indian wedding mandap with golden decorations, red roses, and traditional lighting setup',
    budget: '₹25,00,000',
    duration: '3 Days',
    guests: '800+',
    highlights: ['Traditional Odia Rituals', 'Live Cultural Performances', 'Multi-venue Coordination', '3D Mandap Design']
  },
  {
    id: 'corporate-tech-summit',
    title: 'Tech Innovation Summit',
    location: 'Cuttack, Odisha',
    category: 'Corporate Event',
    description: `A cutting-edge technology summit featuring international speakers, interactive exhibitions, and networking sessions.\n\nDelivered seamless AV integration, live streaming capabilities, and sustainable event practices for 500+ tech professionals.`,
    image: "https://images.unsplash.com/photo-1637665662134-db459c1bbb46",
    imageAlt: 'Modern corporate conference with stage lighting, large screens, and professional attendees in auditorium',
    budget: '₹15,00,000',
    duration: '2 Days',
    guests: '500+',
    highlights: ['International Speakers', 'Live Streaming', 'Interactive Tech Demos', 'Sustainable Practices']
  },
  {
    id: 'cultural-jagannath-festival',
    title: 'Jagannath Cultural Festival',
    location: 'Puri, Odisha',
    category: 'Cultural Celebration',
    description: `An authentic celebration of Lord Jagannath featuring traditional dance performances, cultural exhibitions, and community participation.\n\nPreserved cultural authenticity while ensuring modern safety standards and crowd management for thousands of devotees.`,
    image: "https://images.unsplash.com/photo-1611996302939-731165972119",
    imageAlt: 'Traditional Jagannath temple festival with colorful decorations, devotees, and cultural performances',
    budget: '₹20,00,000',
    duration: '5 Days',
    guests: '2000+',
    highlights: ['Traditional Performances', 'Cultural Authenticity', 'Crowd Management', 'Heritage Preservation']
  },
  {
    id: 'beachside-destination-wedding',
    title: 'Beachside Destination Wedding',
    location: 'Gopalpur Beach, Odisha',
    category: 'Destination Wedding',
    description: `A romantic beachside wedding with sunset ceremonies, beach games, and luxury accommodations for out-of-town guests.\n\nCoordinated travel logistics, weather contingencies, and created magical moments against the backdrop of the Bay of Bengal.`,
    image: "https://images.unsplash.com/photo-1681238325543-7477b5f9445a",
    imageAlt: 'Romantic beach wedding setup with white fabric decorations, tropical flowers, and ocean view at sunset',
    budget: '₹18,00,000',
    duration: '3 Days',
    guests: '150+',
    highlights: ['Beachside Ceremony', 'Travel Coordination', 'Weather Management', 'Luxury Accommodations']
  }];


  const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glassmorphic rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto golden-border"
          onClick={(e) => e?.stopPropagation()}>

          <div className="relative h-64 md:h-80 overflow-hidden rounded-t-3xl">
            <Image
              src={project?.image}
              alt={project?.imageAlt}
              className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 glassmorphic rounded-full flex items-center justify-center hover:bg-accent/20 transition-luxury">

              <Icon name="X" size={20} color="white" />
            </button>
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-sm font-medium rounded-full mb-2">
                {project?.category}
              </span>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-white mb-2">
                {project?.title}
              </h3>
              <p className="font-body text-white/80 flex items-center">
                <Icon name="MapPin" size={16} className="mr-2" />
                {project?.location}
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center glassmorphic rounded-xl p-4">
                <Icon name="DollarSign" size={24} color="var(--color-accent)" className="mx-auto mb-2" />
                <p className="font-body text-sm text-muted-foreground">Budget</p>
                <p className="font-headline text-lg font-semibold text-foreground">{project?.budget}</p>
              </div>
              <div className="text-center glassmorphic rounded-xl p-4">
                <Icon name="Calendar" size={24} color="var(--color-accent)" className="mx-auto mb-2" />
                <p className="font-body text-sm text-muted-foreground">Duration</p>
                <p className="font-headline text-lg font-semibold text-foreground">{project?.duration}</p>
              </div>
              <div className="text-center glassmorphic rounded-xl p-4">
                <Icon name="Users" size={24} color="var(--color-accent)" className="mx-auto mb-2" />
                <p className="font-body text-sm text-muted-foreground">Guests</p>
                <p className="font-headline text-lg font-semibold text-foreground">{project?.guests}</p>
              </div>
            </div>

            <p className="font-body text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
              {project?.description}
            </p>

            <div className="mb-6">
              <h4 className="font-headline text-lg font-semibold text-foreground mb-4">Key Highlights</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project?.highlights?.map((highlight, index) =>
                <div key={index} className="flex items-center space-x-3">
                    <Icon name="Star" size={16} color="var(--color-accent)" />
                    <span className="font-body text-sm text-foreground">{highlight}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                iconName="MessageCircle"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold flex-1"
                onClick={() => {
                  const message = encodeURIComponent(`Hi! I'm interested in a similar event like "${project?.title}". Can we discuss?`);
                  window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                }}>

                Discuss Similar Event
              </Button>
              <Link to="/contact" className="flex-1">
                <Button
                  variant="outline"
                  iconName="Calendar"
                  iconPosition="left"
                  className="border-accent/30 text-accent hover:bg-accent hover:text-black w-full">

                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>);

  };

  return (
    <section ref={containerRef} className="relative py-20 px-4 lg:px-8 bg-gradient-to-b from-background to-card overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          style={{ y, opacity }}>

          <h2 className="font-headline text-3xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-accent">Portfolio</span> Gallery
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our collection of extraordinary events that showcase our expertise in creating 
            cinematic experiences across weddings, corporate events, and cultural celebrations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioProjects?.map((project, index) =>
          <motion.div
            key={project?.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
            onClick={() => setSelectedProject(project)}>

              <motion.div
              className="glassmorphic rounded-3xl overflow-hidden hover:golden-glow-subtle transition-luxury"
              whileHover={{ scale: 1.02, rotateY: 2 }}
              style={{ transformStyle: 'preserve-3d' }}>

                <div className="relative h-64 overflow-hidden">
                  <Image
                  src={project?.image}
                  alt={project?.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-accent/20 backdrop-blur-sm text-accent text-sm font-medium rounded-full">
                      {project?.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-headline text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                      {project?.title}
                    </h3>
                    <p className="font-body text-white/80 text-sm flex items-center">
                      <Icon name="MapPin" size={14} className="mr-2" />
                      {project?.location}
                    </p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 glassmorphic rounded-full flex items-center justify-center">
                      <Icon name="Eye" size={24} color="var(--color-accent)" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Icon name="Users" size={14} className="mr-1" />
                        {project?.guests}
                      </span>
                      <span className="flex items-center">
                        <Icon name="Calendar" size={14} className="mr-1" />
                        {project?.duration}
                      </span>
                    </div>
                    <span className="font-headline text-lg font-semibold text-accent">
                      {project?.budget}
                    </span>
                  </div>
                  
                  <p className="font-body text-muted-foreground text-sm leading-relaxed line-clamp-2">
                    {project?.description?.split('\n')?.[0]}
                  </p>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {project?.highlights?.slice(0, 2)?.map((highlight, idx) =>
                    <span key={idx} className="inline-block px-2 py-1 bg-card/50 text-xs text-muted-foreground rounded">
                          {highlight}
                        </span>
                    )}
                    </div>
                    <Icon name="ArrowRight" size={16} color="var(--color-accent)" className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}>

          <Button
            variant="outline"
            size="lg"
            iconName="Grid"
            iconPosition="left"
            className="border-accent/30 text-accent hover:bg-accent hover:text-black transition-luxury px-8">

            View Complete Portfolio
          </Button>
        </motion.div>
      </div>
      {/* Project Modal */}
      {selectedProject &&
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)} />

      }
      {/* Background Decorative Elements */}
      <div className="absolute top-40 left-10 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
      <div className="absolute bottom-40 right-10 w-32 h-32 bg-neon/10 rounded-full blur-2xl" />
    </section>);

};

export default PortfolioGallery;
