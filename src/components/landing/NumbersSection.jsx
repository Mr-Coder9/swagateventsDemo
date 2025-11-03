import React, { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const NumbersSection = () => {
  const stats = [
    {
      number: 600,
      suffix: '+',
      label: 'events',
    },
    {
      number: 1000,
      suffix: '+',
      label: 'families',
    },
    {
      number: 8,
      suffix: '+',
      label: 'cities',
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8 py-32">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ stat, index }) => {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className="text-center transform transition-all duration-1000"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(50px)',
        transitionDelay: `${index * 0.2}s`,
      }}
    >
      <div className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent mb-4">
        {inView ? (
          <CountUp
            end={stat.number}
            duration={2.5}
            separator=""
            suffix={stat.suffix}
          />
        ) : (
          '0'
        )}
      </div>
      <p className="font-body text-lg sm:text-xl md:text-2xl text-gray-300 uppercase tracking-wider">
        {stat.label}
      </p>
    </div>
  );
};

export default NumbersSection;

