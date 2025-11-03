import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactMethods = () => {
  const contactMethods = [
    {
      id: 1,
      icon: "MessageCircle",
      title: "WhatsApp Consultation",
      description: "Instant messaging with our planning experts for quick queries and real-time support",
      action: "Start Chat",
      primary: true,
      details: [
        "Immediate response within 5 minutes",
        "Share photos and inspiration directly",
        "Voice messages for detailed discussions",
        "Available 24/7 for urgent queries"
      ],
      onClick: () => {
        const message = encodeURIComponent("Hi! I'd love to discuss my dream celebration with Swagat Events 3D. Please help me get started with the planning process.");
        window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
      }
    },
    {
      id: 2,
      icon: "Phone",
      title: "Direct Call",
      description: "Speak directly with our senior event planners for detailed consultation",
      action: "Call Now",
      primary: false,
      details: [
        "Senior planner consultation",
        "Detailed budget discussions",
        "Venue recommendations",
        "Mon-Sat: 9 AM - 8 PM"
      ],
      onClick: () => {
        window.open('tel:+919876543210', '_self');
      }
    },
    {
      id: 3,
      icon: "Mail",
      title: "Email Inquiry",
      description: "Send detailed requirements and receive comprehensive proposals",
      action: "Send Email",
      primary: false,
      details: [
        "Detailed project proposals",
        "Portfolio sharing",
        "Budget breakdowns",
        "Response within 4 hours"
      ],
      onClick: () => {
        const subject = encodeURIComponent("Event Planning Consultation - Swagat Events 3D");
        const body = encodeURIComponent("Dear Swagat Events Team,\n\nI am interested in your premium event planning services. Please provide me with detailed information about your packages and consultation process.\n\nBest regards");
        window.open(`mailto:hello@swagatevents3d.com?subject=${subject}&body=${body}`, '_self');
      }
    },
    {
      id: 4,
      icon: "MapPin",
      title: "Visit Our Studio",
      description: "Experience our 3D visualization studio and meet our team in person",
      action: "Get Directions",
      primary: false,
      details: [
        "3D visualization demos",
        "Portfolio viewing lounge",
        "Sample decoration displays",
        "By appointment only"
      ],
      onClick: () => {
        window.open('https://maps.google.com/?q=20.2961,85.8245', '_blank');
      }
    }
  ];

  return (
    <section className="py-16 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Multiple Ways to <span className="text-accent">Connect</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your preferred communication method and let's start planning your extraordinary celebration
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {contactMethods?.map((method, index) => (
            <motion.div
              key={method?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`glassmorphic p-8 rounded-2xl transition-luxury hover:golden-glow-subtle group ${
                method?.primary ? 'golden-border' : ''
              }`}
            >
              <div className="flex items-start gap-6">
                <div className={`flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center transition-luxury group-hover:scale-110 ${
                  method?.primary 
                    ? 'bg-gradient-to-br from-accent to-accent/80 golden-glow-subtle' :'bg-card border golden-border'
                }`}>
                  <Icon 
                    name={method?.icon} 
                    size={24} 
                    color={method?.primary ? "#000000" : "var(--color-accent)"} 
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-headline text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-luxury">
                    {method?.title}
                  </h3>
                  <p className="font-body text-muted-foreground mb-4">
                    {method?.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {method?.details?.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon name="Check" size={14} color="var(--color-accent)" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={method?.primary ? "default" : "outline"}
                    onClick={method?.onClick}
                    iconName={method?.icon}
                    iconPosition="left"
                    className={method?.primary 
                      ? "bg-accent text-black hover:bg-accent/90 font-cta font-semibold" :"border-accent/30 text-accent hover:bg-accent hover:text-black"
                    }
                  >
                    {method?.action}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;
