import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EventTimeline = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  const events = [
    {
      title: 'Pre Wedding',
      subtitle: 'From the first look',
      color: 'from-pink-500 to-rose-600',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop&q=80',
      overlay: 'bg-gradient-to-br from-pink-900/50 via-rose-900/30 to-pink-900/50',
    },
    {
      title: 'Haldi',
      subtitle: 'Painting joy in yellow',
      color: 'from-yellow-400 to-yellow-600',
      image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&h=800&fit=crop&q=80',
      overlay: 'bg-gradient-to-br from-yellow-900/50 via-yellow-800/30 to-yellow-900/50',
    },
    {
      title: 'Sangeet',
      subtitle: 'Dance becomes a language',
      color: 'from-purple-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=800&fit=crop&q=80',
      overlay: 'bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-purple-900/50',
    },
    {
      title: 'Wedding Day',
      subtitle: 'Two worlds meet',
      color: 'from-yellow-500 to-yellow-700',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&h=800&fit=crop&q=80',
      overlay: 'bg-gradient-to-br from-amber-900/50 via-yellow-900/30 to-amber-900/50',
    },
    {
      title: 'Reception',
      subtitle: 'Love becomes legacy',
      color: 'from-yellow-600 to-yellow-800',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=800&fit=crop&q=80',
      overlay: 'bg-gradient-to-br from-yellow-900/50 via-amber-900/30 to-yellow-900/50',
    },
  ];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const section = sectionRef.current;
    const container = containerRef.current;

    if (!section || !container) return;

    // Calculate scroll distance
    const scrollDistance = container.scrollWidth - window.innerWidth;

    // Animate horizontal scroll with pinning
    gsap.to(container, {
      x: () => -scrollDistance,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollDistance}`,
        pin: true,
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-black">
      <div
        ref={containerRef}
        className="flex h-full w-max"
        style={{ willChange: 'transform' }}
      >
        {events.map((event, index) => (
          <div
            key={index}
            className="w-screen h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 flex-shrink-0"
          >
            <div className="max-w-6xl mx-auto w-full text-center">
              {/* Image Container */}
              <div className="relative w-full h-[400px] md:h-[450px] lg:h-[500px] rounded-2xl mb-8 overflow-hidden shadow-cinematic group">
                {/* Background Image */}
                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    e.target.style.display = 'none';
                  }}
                />
                
                {/* Fallback Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${event.color} ${event.image ? 'hidden' : 'block'}`} />
                
                {/* Overlay Gradient */}
                <div className={`absolute inset-0 ${event.overlay}`} />
                
                {/* Gradient Overlay for better depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                
                {/* Optional: Title overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-white font-serif text-xl md:text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-md bg-black/40 px-8 py-4 rounded-xl border border-white/20">
                    {event.title}
                  </div>
                </div>
              </div>

              <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
                {event.title}
              </h3>
              <p className="font-body text-xl sm:text-2xl md:text-3xl text-yellow-400 italic">
                {event.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventTimeline;

