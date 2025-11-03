import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CulturalTimelineBuilder = () => {
  const [selectedCeremony, setSelectedCeremony] = useState('wedding');
  const [activeDay, setActiveDay] = useState(1);

  const ceremonies = {
    wedding: {
      title: "Traditional Odia Wedding",
      duration: "5 Days",
      description: "Complete traditional wedding ceremony with all sacred rituals",
      timeline: {
        1: {
          day: "Day 1 - Nirbandh",
          rituals: [
            {
              time: "6:00 AM",
              name: "Mangala Aarti",
              description: "Sacred morning prayers to invoke divine blessings for the upcoming ceremonies",
              significance: "Purifies the environment and seeks divine protection",
              duration: "30 minutes"
            },
            {
              time: "10:00 AM",
              name: "Nirbandh Ceremony",
              description: "Formal engagement ceremony with exchange of rings and sacred vows between families",
              significance: "Establishes the sacred bond and commitment between two souls",
              duration: "2 hours"
            },
            {
              time: "12:30 PM",
              name: "Family Feast",
              description: "Traditional lunch with authentic Odia cuisine served to all guests and family members",
              significance: "Celebrates unity and sharing of joy among families",
              duration: "1.5 hours"
            }
          ]
        },
        2: {
          day: "Day 2 - Haldi Ceremony",
          rituals: [
            {
              time: "7:00 AM",
              name: "Ganga Aarti",
              description: "Sacred river worship and purification rituals for bride and groom",
              significance: "Cleanses body and soul before the sacred union",
              duration: "45 minutes"
            },
            {
              time: "11:00 AM",
              name: "Haldi Application",
              description: "Turmeric paste application ceremony with family members and close friends",
              significance: "Purifies and beautifies for the wedding day",
              duration: "2 hours"
            },
            {
              time: "4:00 PM",
              name: "Mehendi Ceremony",
              description: "Intricate henna designs applied to bride\'s hands and feet with cultural patterns",
              significance: "Symbolizes love, joy, and spiritual awakening",
              duration: "3 hours"
            }
          ]
        },
        3: {
          day: "Day 3 - Main Wedding",
          rituals: [
            {
              time: "5:00 AM",
              name: "Brahma Muhurta Puja",
              description: "Sacred morning prayers during the most auspicious time of day",
              significance: "Invokes divine blessings for the sacred union",
              duration: "1 hour"
            },
            {
              time: "9:00 AM",
              name: "Baraat Arrival",
              description: "Groom's procession with traditional music, dance, and cultural celebrations",
              significance: "Marks the arrival of groom\'s family with joy and festivity",
              duration: "1.5 hours"
            },
            {
              time: "11:00 AM",
              name: "Jaimala Exchange",
              description: "Sacred garland exchange ceremony between bride and groom",
              significance: "Mutual acceptance and respect between the couple",
              duration: "30 minutes"
            },
            {
              time: "12:00 PM",
              name: "Saptapadi Ritual",
              description: "Seven sacred steps around the holy fire with sacred vows",
              significance: "Seven promises for lifelong companionship and love",
              duration: "1 hour"
            }
          ]
        }
      }
    },
    thread: {
      title: "Sacred Thread Ceremony",
      duration: "2 Days",
      description: "Upanayana ceremony marking spiritual initiation",
      timeline: {
        1: {
          day: "Day 1 - Preparation",
          rituals: [
            {
              time: "6:00 AM",
              name: "Mundan Ceremony",
              description: "Sacred head shaving ritual performed by family priest",
              significance: "Removes impurities and prepares for spiritual initiation",
              duration: "1 hour"
            },
            {
              time: "10:00 AM",
              name: "Sacred Bath",
              description: "Purification bath with holy water and traditional herbs",
              significance: "Cleanses body and mind for the sacred ceremony",
              duration: "45 minutes"
            }
          ]
        },
        2: {
          day: "Day 2 - Initiation",
          rituals: [
            {
              time: "7:00 AM",
              name: "Gayatri Mantra",
              description: "Teaching of the sacred Gayatri mantra to the initiate",
              significance: "Spiritual awakening and connection to divine knowledge",
              duration: "2 hours"
            },
            {
              time: "11:00 AM",
              name: "Thread Ceremony",
              description: "Sacred thread placement across the shoulder with Vedic chants",
              significance: "Marks entry into spiritual studenthood",
              duration: "1.5 hours"
            }
          ]
        }
      }
    }
  };

  const currentCeremony = ceremonies?.[selectedCeremony];
  const currentDay = currentCeremony?.timeline?.[activeDay];

  return (
    <section className="py-20 bg-gradient-to-b from-charcoal to-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full glassmorphic mb-6">
            <Icon name="Calendar" size={16} className="text-accent mr-2" />
            <span className="text-accent font-accent text-sm">Interactive Timeline</span>
          </div>
          
          <h2 className="font-headline text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Cultural Ceremony
            <span className="text-accent block">Timeline Builder</span>
          </h2>
          
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore detailed timelines of traditional ceremonies with ritual explanations, cultural significance, and proper timing for authentic celebrations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ceremony Selection */}
          <div className="lg:col-span-1">
            <div className="glassmorphic rounded-2xl p-6 golden-border sticky top-24">
              <h3 className="font-headline text-xl font-bold text-foreground mb-6">Select Ceremony</h3>
              
              <div className="space-y-4">
                {Object.entries(ceremonies)?.map(([key, ceremony]) => (
                  <motion.button
                    key={key}
                    onClick={() => {
                      setSelectedCeremony(key);
                      setActiveDay(1);
                    }}
                    className={`w-full text-left p-4 rounded-xl transition-luxury ${
                      selectedCeremony === key
                        ? 'glassmorphic golden-border text-accent' :'bg-card/50 hover:glassmorphic text-foreground'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-headline font-semibold">{ceremony?.title}</h4>
                      <span className="text-xs px-2 py-1 glassmorphic rounded-full">
                        {ceremony?.duration}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{ceremony?.description}</p>
                  </motion.button>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t golden-border">
                <h4 className="font-headline font-semibold text-foreground mb-4">Day Selection</h4>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(currentCeremony?.timeline)?.map((day) => (
                    <Button
                      key={day}
                      variant={activeDay === parseInt(day) ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveDay(parseInt(day))}
                      className={activeDay === parseInt(day) 
                        ? "bg-accent text-black" :"border-accent/30 text-accent hover:bg-accent hover:text-black"
                      }
                    >
                      Day {day}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Display */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCeremony}-${activeDay}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="glassmorphic rounded-2xl p-6 golden-border"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="font-headline text-2xl font-bold text-foreground mb-2">
                      {currentDay?.day}
                    </h3>
                    <p className="text-accent font-medium">{currentCeremony?.title}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Total Rituals</div>
                    <div className="text-2xl font-headline font-bold text-accent">
                      {currentDay?.rituals?.length}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {currentDay?.rituals?.map((ritual, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="relative pl-8 pb-6 border-l-2 border-accent/30 last:border-l-0 last:pb-0"
                    >
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-accent rounded-full border-2 border-background"></div>
                      
                      <div className="glassmorphic p-4 rounded-xl">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-headline text-lg font-semibold text-foreground">
                              {ritual?.name}
                            </h4>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-accent font-medium text-sm">{ritual?.time}</span>
                              <span className="text-muted-foreground text-sm">Duration: {ritual?.duration}</span>
                            </div>
                          </div>
                          <Icon name="Clock" size={16} className="text-accent mt-1" />
                        </div>
                        
                        <p className="text-muted-foreground mb-3 text-sm leading-relaxed">
                          {ritual?.description}
                        </p>
                        
                        <div className="glassmorphic p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Icon name="Star" size={14} className="text-accent" />
                            <span className="text-xs font-medium text-accent">Cultural Significance</span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {ritual?.significance}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t golden-border">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      variant="outline"
                      iconName="Download"
                      iconPosition="left"
                      className="border-accent/30 text-accent hover:bg-accent hover:text-black"
                    >
                      Download Timeline
                    </Button>
                    <Button
                      variant="default"
                      iconName="MessageCircle"
                      iconPosition="left"
                      className="bg-accent text-black hover:bg-accent/90"
                    >
                      Discuss Customization
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalTimelineBuilder;
