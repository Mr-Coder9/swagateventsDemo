import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const CinematicTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const videoRefs = useRef([]);
  const autoPlayIntervalRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      quote: "Swagat Events transformed our wedding into a cinematic dream. Every moment was perfectly orchestrated.",
      author: "Priya & Raj",
      location: "Bhubaneswar Wedding",
      videoUrl: "", // Placeholder - add actual video URLs
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      quote: "The attention to detail and the emotional journey they created was beyond our imagination.",
      author: "Sneha & Arjun",
      location: "Cuttack Celebration",
      videoUrl: "",
      thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      quote: "Not just an event, but a masterpiece. Swagat Events made our story come alive.",
      author: "Meera & Vikram",
      location: "Puri Destination Wedding",
      videoUrl: "",
      thumbnail: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      quote: "Every ritual, every moment was crafted with such care. We couldn't have asked for more.",
      author: "Anita & Ravi",
      location: "Rourkela Reception",
      videoUrl: "",
      thumbnail: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop",
    },
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayIntervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 6000);
    } else {
      if (autoPlayIntervalRef.current) {
        clearInterval(autoPlayIntervalRef.current);
      }
    }

    return () => {
      if (autoPlayIntervalRef.current) {
        clearInterval(autoPlayIntervalRef.current);
      }
    };
  }, [isAutoPlaying, testimonials.length]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden">
      <div className="relative w-full h-screen flex items-center justify-center">
        {/* Video Background */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${currentTestimonial.thumbnail})`,
                filter: 'brightness(0.3)',
              }}
            />
            {/* Placeholder for video - replace with actual video element */}
            {currentTestimonial.videoUrl ? (
              <video
                ref={(el) => (videoRefs.current[currentIndex] = el)}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={currentTestimonial.videoUrl} type="video/mp4" />
              </video>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Quote Overlay */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          >
            <Quote className="w-10 h-10 md:w-12 md:h-12 text-yellow-500 mx-auto mb-4 md:mb-6 opacity-60" />
            <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 md:mb-8 leading-relaxed">
              {currentTestimonial.quote}
            </blockquote>
            <div className="text-yellow-400">
              <p className="font-body text-lg sm:text-xl font-semibold mb-2">
                {currentTestimonial.author}
              </p>
              <p className="font-body text-base md:text-lg text-gray-300 italic">
                {currentTestimonial.location}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 sm:left-8 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/50 hover:bg-black/70 border border-yellow-500/50 hover:border-yellow-500 flex items-center justify-center text-yellow-500 transition-all duration-300 hover:scale-110"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/50 hover:bg-black/70 border border-yellow-500/50 hover:border-yellow-500 flex items-center justify-center text-yellow-500 transition-all duration-300 hover:scale-110"
          aria-label="Next testimonial"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsAutoPlaying(false);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-yellow-500 w-8'
                  : 'bg-gray-500 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CinematicTestimonials;

