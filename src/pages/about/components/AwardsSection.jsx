import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AwardsSection = () => {
  const awards = [
  {
    id: 1,
    title: "Best Wedding Planner Odisha 2023",
    organization: "Wedding Sutra Awards",
    year: "2023",
    image: "https://images.unsplash.com/photo-1699817586387-8591abb95a27",
    alt: "Golden trophy award on elegant pedestal with spotlight illumination",
    description: "Recognized for exceptional creativity and flawless execution in luxury wedding planning"
  },
  {
    id: 2,
    title: "Cultural Heritage Excellence",
    organization: "Odisha Tourism Board",
    year: "2022",
    image: "https://images.unsplash.com/photo-1642912275778-2ffe42c3b5df",
    alt: "Traditional Indian cultural award certificate with ornate golden border design",
    description: "Honored for preserving and promoting Odisha\'s rich cultural traditions in modern celebrations"
  },
  {
    id: 3,
    title: "Innovation in Event Design",
    organization: "Event Industry Council",
    year: "2023",
    image: "https://images.unsplash.com/photo-1595516414141-1a188976c657",
    alt: "Modern crystal award trophy with geometric design on black marble base",
    description: "Pioneering use of 3D technology and immersive experiences in event planning"
  },
  {
    id: 4,
    title: "Client Excellence Award",
    organization: "Wedding Wire India",
    year: "2022",
    image: "https://images.unsplash.com/photo-1730099212657-6a1c6311cb5d",
    alt: "Elegant silver award plaque with engraved text on wooden presentation stand",
    description: "Achieving 99.8% client satisfaction rate with outstanding service delivery"
  }];


  const certifications = [
  {
    name: "Certified Wedding Planner",
    issuer: "International Association of Wedding Planners",
    icon: "Award"
  },
  {
    name: "Cultural Event Specialist",
    issuer: "Heritage Events Certification Board",
    icon: "Star"
  },
  {
    name: "Luxury Event Management",
    issuer: "Premium Events Institute",
    icon: "Crown"
  },
  {
    name: "3D Design Professional",
    issuer: "Digital Arts Certification",
    icon: "Zap"
  }];


  const partnerships = [
  {
    name: "Taj Hotels & Resorts",
    type: "Preferred Venue Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1b00a9c3c-1761993622280.png",
    alt: "Luxury hotel logo with elegant typography and golden accents"
  },
  {
    name: "Mayfair Hotels",
    type: "Exclusive Event Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_156eba576-1761993620573.png",
    alt: "Premium hotel brand logo with sophisticated design elements"
  },
  {
    name: "Odisha Tourism",
    type: "Cultural Heritage Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ad5507dc-1761993621616.png",
    alt: "Government tourism department official logo with traditional motifs"
  },
  {
    name: "Wedding Sutra",
    type: "Media Partner",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a3eb1ff3-1761993619738.png",
    alt: "Wedding magazine publication logo with modern branding design"
  }];


  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Awards Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 glassmorphic rounded-full mb-6">

              <Icon name="Trophy" size={16} color="var(--color-accent)" />
              <span className="font-body text-sm text-accent">Recognition</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-headline text-4xl lg:text-6xl font-bold text-foreground mb-6">

              Awards &
              <span className="block text-accent">Recognition</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">

              Our commitment to excellence has been recognized by industry leaders and cultural organizations across India.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {awards?.map((award, index) =>
            <motion.div
              key={award?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glassmorphic p-6 rounded-2xl hover:golden-glow-subtle transition-luxury group">

                <div className="w-full h-32 overflow-hidden rounded-xl mb-4">
                  <Image
                  src={award?.image}
                  alt={award?.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-luxury" />

                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-8 h-8 bg-accent rounded-full mb-3">
                    <Icon name="Award" size={16} color="var(--color-background)" />
                  </div>
                  <h3 className="font-headline text-lg font-semibold text-foreground mb-2">
                    {award?.title}
                  </h3>
                  <p className="font-body text-accent text-sm mb-2">
                    {award?.organization}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mb-3">
                    {award?.year}
                  </p>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {award?.description}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Certifications Section */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-headline text-3xl font-bold text-foreground text-center mb-12">

            Professional Certifications
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glassmorphic p-4 rounded-xl text-center hover:golden-glow-subtle transition-luxury">

                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name={cert?.icon} size={20} color="var(--color-accent)" />
                </div>
                <h4 className="font-headline text-sm font-semibold text-foreground mb-1">
                  {cert?.name}
                </h4>
                <p className="font-body text-xs text-muted-foreground">
                  {cert?.issuer}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Partnerships Section */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-headline text-3xl font-bold text-foreground text-center mb-12">

            Trusted Partnerships
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerships?.map((partner, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glassmorphic p-6 rounded-xl text-center hover:golden-glow-subtle transition-luxury group">

                <div className="w-full h-16 overflow-hidden rounded-lg mb-4 bg-white/10">
                  <Image
                  src={partner?.logo}
                  alt={partner?.alt}
                  className="w-full h-full object-contain group-hover:scale-105 transition-luxury" />

                </div>
                <h4 className="font-headline text-md font-semibold text-foreground mb-2">
                  {partner?.name}
                </h4>
                <p className="font-body text-xs text-accent">
                  {partner?.type}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default AwardsSection;
