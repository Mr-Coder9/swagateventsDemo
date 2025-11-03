import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceComparison = ({ services, onSelectService }) => {
  const [selectedServices, setSelectedServices] = useState([]);

  const toggleServiceSelection = (serviceId) => {
    setSelectedServices(prev => {
      if (prev?.includes(serviceId)) {
        return prev?.filter(id => id !== serviceId);
      } else if (prev?.length < 3) {
        return [...prev, serviceId];
      }
      return prev;
    });
  };

  const getSelectedServicesData = () => {
    return services?.filter(service => selectedServices?.includes(service?.id));
  };

  const comparisonFeatures = [
    'Planning Duration',
    'Guest Capacity',
    'Venue Options',
    'Decoration Level',
    'Photography',
    'Videography',
    'Catering Options',
    'Entertainment',
    'Transportation',
    'Coordination Team',
    'Post-Event Support',
    'Customization Level'
  ];

  const getFeatureValue = (service, feature) => {
    const featureMap = {
      'Planning Duration': service?.planningDuration || '2-3 months',
      'Guest Capacity': service?.guestCapacity || '100-500',
      'Venue Options': service?.venueOptions || 'Multiple',
      'Decoration Level': service?.decorationLevel || 'Premium',
      'Photography': service?.photography || 'Professional',
      'Videography': service?.videography || 'Cinematic',
      'Catering Options': service?.catering || 'Multi-cuisine',
      'Entertainment': service?.entertainment || 'Live Band',
      'Transportation': service?.transportation || 'Luxury Cars',
      'Coordination Team': service?.coordinationTeam || '5+ Members',
      'Post-Event Support': service?.postEventSupport || '30 days',
      'Customization Level': service?.customizationLevel || 'High'
    };
    return featureMap?.[feature] || 'Available';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glassmorphic rounded-2xl p-8 golden-border"
    >
      <div className="text-center mb-8">
        <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
          Compare Our Services
        </h2>
        <p className="font-body text-muted-foreground max-w-2xl mx-auto">
          Select up to 3 services to compare their features, pricing, and benefits side by side
        </p>
      </div>
      {/* Service Selection */}
      <div className="mb-8">
        <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
          Select Services to Compare ({selectedServices?.length}/3)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {services?.slice(0, 8)?.map((service) => (
            <button
              key={service?.id}
              onClick={() => toggleServiceSelection(service?.id)}
              disabled={!selectedServices?.includes(service?.id) && selectedServices?.length >= 3}
              className={`p-4 rounded-xl border transition-luxury text-left ${
                selectedServices?.includes(service?.id)
                  ? 'border-accent bg-accent/10 text-accent'
                  : selectedServices?.length >= 3
                  ? 'border-accent/20 text-muted-foreground opacity-50 cursor-not-allowed'
                  : 'border-accent/30 text-foreground hover:border-accent/50 hover:bg-accent/5'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  selectedServices?.includes(service?.id) ? 'bg-accent/20' : 'bg-card'
                }`}>
                  <Icon 
                    name={service?.icon} 
                    size={16} 
                    color={selectedServices?.includes(service?.id) ? "var(--color-accent)" : "var(--color-muted-foreground)"} 
                  />
                </div>
                <div>
                  <h4 className="font-cta text-sm font-semibold">
                    {service?.title}
                  </h4>
                  <p className="font-body text-xs opacity-80">
                    {service?.startingPrice}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Comparison Table */}
      {selectedServices?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent/20">
                <th className="text-left py-4 px-4 font-headline text-lg font-semibold text-foreground">
                  Features
                </th>
                {getSelectedServicesData()?.map((service) => (
                  <th key={service?.id} className="text-center py-4 px-4 min-w-48">
                    <div className="glassmorphic rounded-xl p-4 golden-border">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                        <Icon name={service?.icon} size={20} color="var(--color-accent)" />
                      </div>
                      <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                        {service?.title}
                      </h4>
                      <p className="font-cta text-accent font-bold">
                        {service?.startingPrice}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onSelectService(service)}
                        className="mt-3 border-accent/30 text-accent hover:bg-accent hover:text-black"
                      >
                        Select
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures?.map((feature, index) => (
                <motion.tr
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-accent/10 hover:bg-accent/5 transition-luxury"
                >
                  <td className="py-4 px-4 font-body text-sm font-medium text-foreground">
                    {feature}
                  </td>
                  {getSelectedServicesData()?.map((service) => (
                    <td key={service?.id} className="py-4 px-4 text-center">
                      <span className="font-body text-sm text-muted-foreground">
                        {getFeatureValue(service, feature)}
                      </span>
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
      {selectedServices?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="GitCompare" size={24} color="var(--color-accent)" />
          </div>
          <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
            No Services Selected
          </h3>
          <p className="font-body text-muted-foreground">
            Choose services from above to see a detailed comparison
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default ServiceComparison;
