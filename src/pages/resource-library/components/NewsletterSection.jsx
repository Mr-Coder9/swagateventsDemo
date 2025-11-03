import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e?.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 2000);
  };

  const benefits = [
    {
      icon: "BookOpen",
      title: "Weekly Planning Guides",
      description: "Get expert wedding planning tips delivered to your inbox"
    },
    {
      icon: "Palette",
      title: "Trend Forecasts",
      description: "Stay ahead with the latest wedding design trends and color palettes"
    },
    {
      icon: "Gift",
      title: "Exclusive Templates",
      description: "Access premium planning templates and checklists for subscribers only"
    },
    {
      icon: "Users",
      title: "Community Access",
      description: "Join our exclusive community of couples and planning experts"
    }
  ];

  if (isSubscribed) {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glassmorphic rounded-3xl p-8 lg:p-12 text-center golden-glow-subtle mb-16"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Icon name="CheckCircle" size={40} color="black" />
        </motion.div>
        <h3 className="font-headline text-2xl font-bold text-foreground mb-4">
          Welcome to the Swagat Family! 🎉
        </h3>
        <p className="text-muted-foreground text-lg mb-6">
          Thank you for subscribing! Check your inbox for your welcome gift - a complete wedding planning starter kit.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="default"
            iconName="Download"
            iconPosition="left"
            className="bg-accent text-black hover:bg-accent/90"
          >
            Download Starter Kit
          </Button>
          <Button
            variant="outline"
            iconName="Users"
            iconPosition="left"
            className="border-accent/30 text-accent hover:bg-accent hover:text-black"
          >
            Join Community
          </Button>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glassmorphic rounded-3xl p-8 lg:p-12 mb-16 golden-glow-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Mail" size={24} color="var(--color-accent)" />
            <span className="text-accent font-cta font-semibold text-sm uppercase tracking-wider">
              Exclusive Content
            </span>
          </div>
          
          <h2 className="font-headline text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Join 10,000+ Couples Planning Their Dream Wedding
          </h2>
          
          <p className="text-muted-foreground text-lg mb-8">
            Get exclusive access to premium planning resources, trend insights, and expert tips delivered weekly. Plus, receive our complete wedding planning starter kit as a welcome gift!
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {benefits?.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3"
              >
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={benefit?.icon} size={16} color="var(--color-accent)" />
                </div>
                <div>
                  <h4 className="font-cta font-semibold text-foreground text-sm mb-1">
                    {benefit?.title}
                  </h4>
                  <p className="text-muted-foreground text-xs">
                    {benefit?.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Subscription Form */}
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                required
                className="flex-1 glassmorphic border-accent/20 focus:border-accent"
              />
              <Button
                type="submit"
                loading={isLoading}
                iconName="ArrowRight"
                iconPosition="right"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold px-8"
              >
                Subscribe Free
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              No spam, unsubscribe anytime. We respect your privacy and never share your data.
            </p>
          </form>
        </div>

        {/* Visual Element */}
        <div className="relative">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative glassmorphic rounded-2xl p-8 golden-glow"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Gift" size={32} color="black" />
              </div>
              <h3 className="font-headline text-xl font-bold text-foreground mb-2">
                Welcome Gift
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Complete Wedding Planning Starter Kit
              </p>
              <div className="space-y-2 text-left">
                {[
                  "12-Month Planning Timeline",
                  "Budget Calculator Template", 
                  "Vendor Comparison Sheets",
                  "Guest List Manager"
                ]?.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <Icon name="Check" size={14} color="var(--color-accent)" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              x: [0, 5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-4 -right-4 w-12 h-12 bg-neon/20 rounded-full flex items-center justify-center"
          >
            <Icon name="Star" size={20} color="var(--color-neon)" fill="var(--color-neon)" />
          </motion.div>

          <motion.div
            animate={{ 
              y: [0, 10, 0],
              x: [0, -3, 0]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute -bottom-2 -left-2 w-8 h-8 bg-accent/30 rounded-full flex items-center justify-center"
          >
            <Icon name="Heart" size={16} color="var(--color-accent)" fill="var(--color-accent)" />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default NewsletterSection;
