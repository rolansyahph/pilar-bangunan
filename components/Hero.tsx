import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import ScrollReveal from './ScrollReveal';

const Hero: React.FC = () => {
  const { data } = useData();
  const { hero } = data;
  const bgRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const frameId = useRef<number | null>(null);

  useEffect(() => {
    const updateParallax = () => {
      if (!bgRef.current || !sectionRef.current) return;
      
      const scrollY = window.scrollY;
      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight;
      
      // Check if hero is visible in viewport
      if (scrollY < sectionTop + sectionHeight) {
        // Parallax factor: 0.3 (subtle movement)
        // Background moves down 30% of the scroll distance, making it look deeper
        const yPos = scrollY * 0.3;
        bgRef.current.style.transform = `translate3d(0, ${yPos}px, 0)`;
      }
      
      frameId.current = requestAnimationFrame(updateParallax);
    };

    frameId.current = requestAnimationFrame(updateParallax);
    
    return () => {
      if (frameId.current) cancelAnimationFrame(frameId.current);
    };
  }, []);

  return (
    <section 
      id="hero" 
      ref={sectionRef}
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center text-white overflow-hidden bg-primary"
    >
      {/* 
        Parallax Background Layer 
        - Oversized (120%) to allow movement without showing edges
        - Initial -10% offset to center the "window" of movement
      */}
      <div 
        ref={bgRef}
        className="absolute inset-0 -top-[10%] h-[120%] w-full z-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.75)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform'
        }}
      />
      
      {/* Refined Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-primary/80 z-[1] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <ScrollReveal animation="fade-up" delay={100}>
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 border border-secondary/50 text-secondary text-xs md:text-sm font-bold mb-8 tracking-[0.2em] uppercase backdrop-blur-md">
              {hero.tagline}
            </span>
          </ScrollReveal>
          
          <ScrollReveal animation="fade-up" delay={300}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold leading-[1.1] mb-8 tracking-tight">
              {hero.headlinePart1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-yellow-200 to-secondary bg-[length:200%_auto] animate-gradient-x">
                {hero.headlineHighlight}
              </span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal animation="fade-up" delay={500}>
            <p className="text-lg md:text-2xl text-gray-200 mb-12 max-w-2xl font-light leading-relaxed">
              {hero.description}
            </p>
          </ScrollReveal>
          
          <ScrollReveal animation="fade-up" delay={700}>
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="#contact" 
                className="group bg-secondary hover:bg-amber-600 text-white font-bold py-5 px-10 rounded-full transition-all transform hover:scale-105 shadow-2xl shadow-amber-500/40 flex items-center justify-center gap-3 text-lg"
              >
                Konsultasi Gratis 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#portfolio" 
                className="group bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold py-5 px-10 rounded-full transition-all flex items-center justify-center gap-2 text-lg hover:border-white/60"
              >
                Lihat Proyek
                <div className="w-2 h-2 bg-secondary rounded-full group-hover:scale-150 transition-transform"></div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-10">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-secondary to-transparent"></div>
      </div>
      
      <div className="absolute -bottom-1 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent z-20"></div>
    </section>
  );
};

export default Hero;