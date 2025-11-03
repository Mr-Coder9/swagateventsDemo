import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CinematicHero = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const textContainerRef = useRef(null);
  const headlineRef = useRef(null);
  const subtextRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hero = heroRef.current;
    const image = imageRef.current;
    const textContainer = textContainerRef.current;
    const headline = headlineRef.current;
    const subtext = subtextRef.current;

    if (!hero || !image || !textContainer || !headline || !subtext) return;

    // Auto fade-in on load
    gsap.fromTo(
      hero,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: 'power2.out' }
    );

    // Parallax effect on scroll
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(image, {
          y: progress * 100,
          scale: 1 + progress * 0.1,
          duration: 0.3,
        });
      },
    });

    // Text entrance animations
    gsap.fromTo(
      headline,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.8,
        ease: 'power3.out',
      }
    );

    gsap.fromTo(
      subtext,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.3,
        ease: 'power3.out',
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero relative h-screen w-full overflow-hidden"
    >
      {/* Background Image Container with Glow Overlay */}
      <div className="absolute inset-0">
        <img
          ref={imageRef}
          src="/assets/images/diwali2.png"
          alt="Beautiful decorated wedding house entrance at night with marigold garlands and diyas"
          className="h-full w-full object-cover"
          loading="eager"
          onError={(e) => {
            // Fallback to Unsplash image if local image fails to load
            e.target.src = 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&h=1080&fit=crop&q=80';
          }}
        />

        {/* Glow overlay - positioned at actual light locations in the image */}
        <div
          className="absolute inset-0 animate-light-glow mix-blend-color-dodge opacity-30 pointer-events-none"
          style={{
            background: `
              /* Vertical garland lights across the top porch area */
              radial-gradient(ellipse 200px 400px at 15% 28%, rgba(255, 193, 7, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 25% 28%, rgba(255, 215, 0, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 35% 28%, rgba(255, 193, 7, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 45% 28%, rgba(255, 215, 0, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 55% 28%, rgba(255, 193, 7, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 65% 28%, rgba(255, 215, 0, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 75% 28%, rgba(255, 193, 7, 1) 0%, transparent 40%),
              radial-gradient(ellipse 200px 400px at 85% 28%, rgba(255, 215, 0, 1) 0%, transparent 40%),
              /* Door area lighting */
              radial-gradient(circle at 50% 50%, rgba(255, 193, 7, 0.9) 0%, transparent 25%),
              /* Ground-level diyas - main cluster on steps in front of door */
              radial-gradient(circle at 48% 72%, rgba(255, 193, 7, 0.85) 0%, transparent 20%),
              radial-gradient(circle at 44% 72%, rgba(255, 215, 0, 0.85) 0%, transparent 20%),
              radial-gradient(circle at 52% 72%, rgba(255, 193, 7, 0.85) 0%, transparent 20%),
              radial-gradient(circle at 46% 74%, rgba(255, 215, 0, 0.85) 0%, transparent 20%),
              radial-gradient(circle at 50% 74%, rgba(255, 193, 7, 0.85) 0%, transparent 20%),
              /* Left side ground diyas */
              radial-gradient(circle at 12% 68%, rgba(255, 193, 7, 0.8) 0%, transparent 18%),
              radial-gradient(circle at 22% 70%, rgba(255, 215, 0, 0.8) 0%, transparent 18%),
              radial-gradient(circle at 18% 72%, rgba(255, 193, 7, 0.8) 0%, transparent 18%),
              /* Center-left pedestal cluster */
              radial-gradient(circle at 28% 65%, rgba(255, 215, 0, 0.9) 0%, transparent 22%),
              radial-gradient(circle at 30% 66%, rgba(255, 193, 7, 0.85) 0%, transparent 20%),
              radial-gradient(circle at 26% 67%, rgba(255, 215, 0, 0.85) 0%, transparent 20%),
              /* Right side ground diyas */
              radial-gradient(circle at 78% 70%, rgba(255, 193, 7, 0.8) 0%, transparent 18%),
              radial-gradient(circle at 82% 72%, rgba(255, 215, 0, 0.8) 0%, transparent 18%),
              radial-gradient(circle at 86% 71%, rgba(255, 193, 7, 0.8) 0%, transparent 18%),
              /* Right side platform/cluster */
              radial-gradient(circle at 88% 68%, rgba(255, 215, 0, 0.9) 0%, transparent 22%),
              radial-gradient(circle at 90% 69%, rgba(255, 193, 7, 0.85) 0%, transparent 20%),
              radial-gradient(circle at 86% 69%, rgba(255, 215, 0, 0.85) 0%, transparent 20%)
            `,
          }}
        />
      </div>

      {/* Dark Vignette for Text Readability */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, transparent 20%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.67) 80%, rgba(0, 0, 0, 0.67) 100%)',
        }}
      />

      {/* Content - Hero Text */}
      <div
        ref={textContainerRef}
        className="relative z-20 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 text-center"
      >
        <div className="max-w-7xl mx-auto">
          {/* Main Headline */}
          <h1
            ref={headlineRef}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
            style={{ opacity: 0 }}
          >
            <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl">
              We Turn Moments
            </span>
            <br />
            <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-2xl">
              Into Cinematic Memories
            </span>
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="font-body text-lg sm:text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-lg"
            style={{ opacity: 0 }}
          >
            Luxury Wedding & Event Directors crafting emotional, unforgettable celebrations.
          </p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.8 }}
          >
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-lg rounded-lg shadow-golden-glow hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Plan Your Event
            </motion.button>
            <motion.button
              className="px-8 py-4 border-2 border-yellow-500 text-yellow-500 font-bold text-lg rounded-lg bg-black/30 backdrop-blur-sm hover:bg-yellow-500 hover:text-black transition-all duration-300 transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Our Work
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-yellow-500 cursor-pointer"
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CinematicHero;
