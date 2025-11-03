import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ValuesSection = () => {
  const coreValues = [
    {
      icon: "Heart",
      title: "Authenticity",
      description: "We honor cultural traditions while embracing contemporary innovation, ensuring every celebration reflects genuine heritage and personal values.",
      color: "from-red-500/20 to-pink-500/20"
    },
    {
      icon: "Sparkles",
      title: "Excellence",
      description: "Uncompromising commitment to quality in every detail, from initial consultation to final execution, exceeding expectations consistently.",
      color: "from-accent/20 to-yellow-500/20"
    },
    {
      icon: "Users",
      title: "Relationships",
      description: "Building lasting connections with clients, vendors, and communities through trust, transparency, and genuine care for their success.",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: "Zap",
      title: "Innovation",
      description: "Pioneering new technologies and creative approaches to transform traditional event planning into immersive, memorable experiences.",
      color: "from-neon/20 to-purple-500/20"
    },
    {
      icon: "Shield",
      title: "Integrity",
      description: "Maintaining ethical business practices, honest communication, and reliable service delivery that builds confidence and peace of mind.",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: "Globe",
      title: "Cultural Sensitivity",
      description: "Deep respect for diverse traditions, customs, and beliefs, ensuring inclusive celebrations that honor every family's unique heritage.",
      color: "from-orange-500/20 to-amber-500/20"
    }
  ];

  const brandMessages = [
    {
      message: "We Make Your Dreams Come Alive",
      description: "Transformation focus - turning visions into tangible, breathtaking realities",
      icon: "Star"
    },
    {
      message: "Making Every Moment Memorable",
      description: "Emotional permanence - creating lasting memories that transcend time",
      icon: "Clock"
    },
    {
      message: "Premium Wedding & Event Planning Specialists",
      description: "Expertise positioning - recognized leaders in luxury celebration design",
      icon: "Crown"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 glassmorphic rounded-full mb-6"
            >
              <Icon name="Compass" size={16} color="var(--color-accent)" />
              <span className="font-body text-sm text-accent">Our Values</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-headline text-4xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Guiding
              <span className="block text-accent">Principles</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-lg text-muted-foreground max-w-3xl mx-auto"
            >
              Our core values shape every decision, interaction, and celebration we create, ensuring consistent excellence and authentic experiences.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues?.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glassmorphic p-8 rounded-2xl hover:golden-glow-subtle transition-luxury group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${value?.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-luxury`}>
                  <Icon name={value?.icon} size={28} color="var(--color-accent)" />
                </div>
                
                <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
                  {value?.title}
                </h3>
                
                <p className="font-body text-muted-foreground leading-relaxed">
                  {value?.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Brand Messages */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-headline text-3xl font-bold text-foreground text-center mb-12"
          >
            Our Brand Promise
          </motion.h3>

          <div className="space-y-8">
            {brandMessages?.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="glassmorphic p-8 rounded-2xl golden-border"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name={brand?.icon} size={24} color="var(--color-background)" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-headline text-2xl font-bold text-accent mb-3">
                      "{brand?.message}"
                    </h4>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {brand?.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cultural Integration */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glassmorphic p-8 lg:p-12 rounded-3xl golden-border text-center"
        >
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="Lotus" size={32} color="var(--color-accent)" />
            </div>
            
            <h3 className="font-headline text-3xl font-bold text-foreground mb-6">
              Cultural Integration Philosophy
            </h3>
            
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
              We believe in the seamless blend of English communication with deep cultural references, respecting traditional values while embracing modern expression. Our approach honors the sacred nature of celebrations while making them accessible and meaningful to contemporary families.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="BookOpen" size={20} color="var(--color-accent)" />
                </div>
                <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                  Traditional Wisdom
                </h4>
                <p className="font-body text-sm text-muted-foreground">
                  Honoring ancestral customs and rituals
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
                </div>
                <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                  Modern Innovation
                </h4>
                <p className="font-body text-sm text-muted-foreground">
                  Contemporary design and technology
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Heart" size={20} color="var(--color-accent)" />
                </div>
                <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                  Emotional Connection
                </h4>
                <p className="font-body text-sm text-muted-foreground">
                  Creating meaningful, lasting memories
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesSection;
