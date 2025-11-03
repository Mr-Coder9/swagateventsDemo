import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const StorylineReveal = () => {
  const sectionRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const section = sectionRef.current;
    const text1 = text1Ref.current;
    const text2 = text2Ref.current;
    const text3 = text3Ref.current;

    if (!section || !text1 || !text2 || !text3) return;

    // Animate background gradient
    gsap.to(section, {
      background: 'linear-gradient(180deg, #000000 0%, #1a0f00 50%, #332100 100%)',
      scrollTrigger: {
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      },
    });

    // Animate text 1
    gsap.fromTo(
      text1,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: text1,
          start: 'top 80%',
          end: 'top 50%',
          scrub: true,
        },
      }
    );

    // Animate text 2
    gsap.fromTo(
      text2,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: text2,
          start: 'top 80%',
          end: 'top 50%',
          scrub: true,
        },
      }
    );

    // Animate text 3
    gsap.fromTo(
      text3,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: text3,
          start: 'top 80%',
          end: 'top 50%',
          scrub: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8 py-32"
    >
      <div className="max-w-4xl mx-auto text-center space-y-12 md:space-y-16">
        <h2
          ref={text1Ref}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-400 opacity-0"
        >
          Every ceremony has a rhythm...
        </h2>

        <h2
          ref={text2Ref}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-300 opacity-0"
        >
          Every ritual has a feeling...
        </h2>

        <h2
          ref={text3Ref}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent opacity-0"
        >
          Every celebration deserves a director.
        </h2>
      </div>
    </section>
  );
};

export default StorylineReveal;

