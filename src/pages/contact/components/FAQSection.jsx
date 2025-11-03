import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "How quickly can you respond to my consultation request?",
      answer: "We respond to all consultation requests within 2 hours during business hours (9 AM - 8 PM). For WhatsApp messages, our response time is typically within 5 minutes. Emergency consultations are available 24/7 for urgent event planning needs."
    },
    {
      question: "What information should I prepare for the consultation?",
      answer: "Please have ready: your preferred event date, approximate guest count, budget range, venue preferences (if any), and any specific themes or ideas you have in mind. Don't worry if some details are unclear - our consultation will help clarify your vision."
    },
    {
      question: "Is the initial consultation really free?",
      answer: "Yes, absolutely! Our initial consultation is completely free with no obligations. This includes a detailed discussion of your requirements, preliminary budget estimation, and basic planning recommendations. We believe in building relationships first."
    },
    {
      question: "Can I visit your 3D studio before booking?",
      answer: "Definitely! We encourage studio visits to see our 3D visualization capabilities firsthand. You can schedule a visit through WhatsApp or by calling us. We'll demonstrate how we bring event concepts to life using cutting-edge 3D technology."
    },
    {
      question: "Do you handle events outside Bhubaneswar?",
      answer: "Yes, we provide services across Odisha and neighboring states. For destination events, we conduct site visits and coordinate with local vendors while maintaining our quality standards. Additional travel costs may apply for locations beyond 100km from Bhubaneswar."
    },
    {
      question: "What makes your consultation process different?",
      answer: "Our consultation includes 3D visualization previews, cultural ceremony expertise, transparent pricing, and personalized planning approaches. We use advanced technology to show you exactly how your event will look before execution, ensuring no surprises."
    },
    {
      question: "How do you ensure data privacy and security?",
      answer: "We maintain strict confidentiality protocols for all client information. Your personal details, event plans, and communications are secured with industry-standard encryption. We never share client information with third parties without explicit consent."
    },
    {
      question: "What if I need to reschedule my consultation?",
      answer: "No problem! We understand that schedules change. Simply contact us via WhatsApp or phone at least 2 hours before your scheduled consultation, and we'll happily reschedule at your convenience. We offer flexible timing including evening and weekend slots."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Consultation <span className="text-accent">Questions</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Get answers to common questions about our consultation process and services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs?.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphic rounded-xl overflow-hidden transition-luxury hover:golden-glow-subtle"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between transition-luxury hover:bg-accent/5"
              >
                <h3 className="font-headline text-lg font-semibold text-foreground pr-4">
                  {faq?.question}
                </h3>
                <div className={`flex-shrink-0 transition-transform duration-300 ${
                  openFAQ === index ? 'rotate-180' : ''
                }`}>
                  <Icon name="ChevronDown" size={20} color="var(--color-accent)" />
                </div>
              </button>

              <AnimatePresence>
                {openFAQ === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t golden-border">
                      <p className="font-body text-muted-foreground pt-4 leading-relaxed">
                        {faq?.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="glassmorphic p-8 rounded-2xl">
            <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
              Still Have Questions?
            </h3>
            <p className="font-body text-muted-foreground mb-6">
              Our consultation experts are ready to address any specific concerns about your event planning needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                onClick={() => {
                  const message = encodeURIComponent("Hi! I have some specific questions about your consultation process. Can we discuss them?");
                  window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
                }}
                iconName="MessageCircle"
                iconPosition="left"
                className="bg-accent text-black hover:bg-accent/90 font-cta font-semibold"
              >
                Ask on WhatsApp
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open('tel:+919876543210', '_self')}
                iconName="Phone"
                iconPosition="left"
                className="border-accent/30 text-accent hover:bg-accent hover:text-black"
              >
                Call Directly
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
