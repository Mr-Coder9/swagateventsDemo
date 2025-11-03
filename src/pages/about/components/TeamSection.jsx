import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TeamSection = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
  {
    id: 1,
    name: "Rajesh Kumar Patel",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1659128103058-05d3bda8c04f",
    alt: "Professional headshot of Indian man in navy blue suit with warm smile",
    experience: "12+ Years",
    specialization: "Luxury Wedding Design & Cultural Events",
    bio: "Visionary leader with deep roots in Odisha's cultural heritage. Rajesh combines traditional wisdom with contemporary luxury to create unforgettable celebrations. His expertise in cultural ceremonies and modern event production has made Swagat Events the premier choice for discerning clients.",
    achievements: [
    "Featured in Wedding Sutra Magazine 2023",
    "Odisha Wedding Planner of the Year 2022",
    "500+ Successful Events Delivered"],

    expertise: ["Cultural Ceremonies", "Luxury Weddings", "Event Design", "Vendor Management"]
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Lead Event Coordinator",
    image: "https://images.unsplash.com/photo-1706565029882-6f25f1d9af65",
    alt: "Professional woman with long dark hair in elegant black blazer smiling confidently",
    experience: "8+ Years",
    specialization: "Corporate Events & Destination Weddings",
    bio: "Master coordinator with exceptional organizational skills and attention to detail. Priya ensures seamless execution of complex events while maintaining the highest standards of client service. Her multilingual abilities and cultural sensitivity make her invaluable for diverse celebrations.",
    achievements: [
    "Coordinated 200+ Destination Weddings",
    "Corporate Event Excellence Award 2023",
    "Client Satisfaction Rate: 99.8%"],

    expertise: ["Project Management", "Vendor Coordination", "Timeline Planning", "Crisis Management"]
  },
  {
    id: 3,
    name: "Arjun Mishra",
    role: "Creative Design Head",
    image: "https://images.unsplash.com/photo-1677615852737-2b2dfce8b547",
    alt: "Creative professional man with beard wearing casual shirt in modern studio setting",
    experience: "10+ Years",
    specialization: "3D Design & Visual Storytelling",
    bio: "Innovative designer who brings dreams to visual reality through cutting-edge 3D technology and artistic vision. Arjun\'s background in architecture and digital arts enables him to create immersive experiences that captivate and inspire guests.",
    achievements: [
    "International Design Award Winner 2023",
    "Pioneer in 3D Wedding Visualization",
    "Featured in Design India Magazine"],

    expertise: ["3D Visualization", "Stage Design", "Lighting Design", "Digital Arts"]
  },
  {
    id: 4,
    name: "Meera Nayak",
    role: "Cultural Heritage Specialist",
    image: "https://images.unsplash.com/photo-1703606032964-3b4026de4cd6",
    alt: "Elegant Indian woman in traditional saree with warm smile and cultural jewelry",
    experience: "15+ Years",
    specialization: "Traditional Ceremonies & Rituals",
    bio: "Guardian of Odisha's rich cultural traditions with deep knowledge of regional customs and ceremonies. Meera ensures authentic representation of cultural elements while seamlessly integrating them with modern celebration styles.",
    achievements: [
    "Cultural Preservation Award 2022",
    "Expert in 50+ Traditional Ceremonies",
    "Published Author on Odisha Traditions"],

    expertise: ["Cultural Ceremonies", "Traditional Rituals", "Regional Customs", "Heritage Consulting"]
  }];


  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 glassmorphic rounded-full mb-6">

            <Icon name="Users" size={16} color="var(--color-accent)" />
            <span className="font-body text-sm text-accent">Dream Team</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-headline text-4xl lg:text-6xl font-bold text-foreground mb-6">

            Meet Our
            <span className="block text-accent">Visionaries</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">

            Our passionate team of experts brings together decades of experience, cultural wisdom, and creative innovation to make your dreams come alive.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {teamMembers?.map((member, index) =>
          <motion.div
            key={member?.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glassmorphic p-6 rounded-2xl hover:golden-glow-subtle transition-luxury cursor-pointer group"
            onClick={() => setSelectedMember(member)}>

              <div className="relative mb-6">
                <div className="w-full h-48 overflow-hidden rounded-xl">
                  <Image
                  src={member?.image}
                  alt={member?.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-luxury" />

                </div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-accent rounded-full flex items-center justify-center golden-glow">
                  <Icon name="Star" size={20} color="var(--color-background)" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
                  {member?.name}
                </h3>
                <p className="font-body text-accent text-sm mb-3">
                  {member?.role}
                </p>
                <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                  <span>{member?.experience}</span>
                  <div className="w-1 h-1 bg-accent rounded-full"></div>
                  <span>Expert</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Team Modal */}
        <AnimatePresence>
          {selectedMember &&
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMember(null)}>

              <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glassmorphic p-8 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto golden-border"
              onClick={(e) => e?.stopPropagation()}>

                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 overflow-hidden rounded-full">
                      <Image
                      src={selectedMember?.image}
                      alt={selectedMember?.alt}
                      className="w-full h-full object-cover" />

                    </div>
                    <div>
                      <h3 className="font-headline text-2xl font-bold text-foreground">
                        {selectedMember?.name}
                      </h3>
                      <p className="font-body text-accent">{selectedMember?.role}</p>
                    </div>
                  </div>
                  <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedMember(null)}>

                    <Icon name="X" size={20} />
                  </Button>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-headline text-lg font-semibold text-foreground mb-4">
                      About {selectedMember?.name?.split(' ')?.[0]}
                    </h4>
                    <p className="font-body text-muted-foreground leading-relaxed mb-6">
                      {selectedMember?.bio}
                    </p>

                    <div className="mb-6">
                      <h5 className="font-headline text-md font-semibold text-foreground mb-3">
                        Key Achievements
                      </h5>
                      <ul className="space-y-2">
                        {selectedMember?.achievements?.map((achievement, index) =>
                      <li key={index} className="flex items-start space-x-2">
                            <Icon name="Award" size={16} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
                            <span className="font-body text-sm text-muted-foreground">{achievement}</span>
                          </li>
                      )}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <div className="mb-6">
                      <h5 className="font-headline text-md font-semibold text-foreground mb-3">
                        Specialization
                      </h5>
                      <p className="font-body text-accent text-sm mb-4">
                        {selectedMember?.specialization}
                      </p>
                    </div>

                    <div>
                      <h5 className="font-headline text-md font-semibold text-foreground mb-3">
                        Core Expertise
                      </h5>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedMember?.expertise?.map((skill, index) =>
                      <div
                        key={index}
                        className="px-3 py-2 bg-accent/10 rounded-lg text-center">

                            <span className="font-body text-xs text-accent">{skill}</span>
                          </div>
                      )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </section>);

};

export default TeamSection;
