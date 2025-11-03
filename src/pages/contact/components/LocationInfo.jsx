import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationInfo = () => {
  const locationDetails = [
    {
      icon: "MapPin",
      title: "Studio Address",
      content: "Swagat Events 3D Studio\nSaheed Nagar, Bhubaneswar\nOdisha 751007, India",
      action: "Get Directions",
      onClick: () => window.open('https://maps.google.com/?q=20.2961,85.8245', '_blank')
    },
    {
      icon: "Clock",
      title: "Business Hours",
      content: "Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM\nEmergency Support: 24/7",
      action: "Call Now",
      onClick: () => window.open('tel:+919876543210', '_self')
    },
    {
      icon: "Car",
      title: "Parking & Access",
      content: "Free parking available\nWheelchair accessible\nPublic transport nearby\nEasy highway access",
      action: "View Transport",
      onClick: () => window.open('https://maps.google.com/?q=20.2961,85.8245&layer=transit', '_blank')
    }
  ];

  const nearbyLandmarks = [
    "Kalinga Hospital - 2 min walk",
    "Saheed Nagar Market - 5 min walk", 
    "Biju Patnaik Airport - 15 min drive",
    "Railway Station - 20 min drive"
  ];

  return (
    <section className="py-16 px-4 bg-card/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Visit Our <span className="text-accent">3D Studio</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience our state-of-the-art visualization studio and see your dreams come to life in 3D
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {locationDetails?.map((detail, index) => (
              <div key={index} className="glassmorphic p-6 rounded-xl transition-luxury hover:golden-glow-subtle">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center golden-glow-subtle">
                    <Icon name={detail?.icon} size={20} color="#000000" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline text-lg font-semibold text-foreground mb-2">
                      {detail?.title}
                    </h3>
                    <p className="font-body text-muted-foreground mb-4 whitespace-pre-line">
                      {detail?.content}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={detail?.onClick}
                      iconName={detail?.icon}
                      iconPosition="left"
                      className="border-accent/30 text-accent hover:bg-accent hover:text-black"
                    >
                      {detail?.action}
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {/* Nearby Landmarks */}
            <div className="glassmorphic p-6 rounded-xl">
              <h3 className="font-headline text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Icon name="Navigation" size={20} color="var(--color-accent)" />
                Nearby Landmarks
              </h3>
              <ul className="space-y-2">
                {nearbyLandmarks?.map((landmark, index) => (
                  <li key={index} className="flex items-center gap-2 text-muted-foreground">
                    <Icon name="MapPin" size={14} color="var(--color-accent)" />
                    <span className="font-body text-sm">{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glassmorphic p-4 rounded-2xl">
              <div className="relative w-full h-96 rounded-xl overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Swagat Events 3D Studio Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=20.2961,85.8245&z=15&output=embed"
                  className="border-0"
                ></iframe>
                
                {/* Map Overlay */}
                <div className="absolute top-4 left-4 glassmorphic p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse-golden"></div>
                    <span className="font-body text-sm font-medium text-foreground">
                      Swagat Events 3D
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => window.open('https://maps.google.com/?q=20.2961,85.8245', '_blank')}
                  iconName="Navigation"
                  iconPosition="left"
                  className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold"
                >
                  Open in Maps
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const message = encodeURIComponent("Hi! I'd like to schedule a visit to your 3D studio. When would be a good time?");
                    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                  }}
                  iconName="Calendar"
                  iconPosition="left"
                  className="border-accent/30 text-accent hover:bg-accent hover:text-black"
                >
                  Schedule Visit
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationInfo;
