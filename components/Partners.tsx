import React from 'react';
import { useData } from '../contexts/DataContext';
import ScrollReveal from './ScrollReveal';

const Partners: React.FC = () => {
  const { data } = useData();
  
  if (!data.partners || data.partners.length === 0) return null;

  return (
    <section className="py-24 bg-white border-y border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal animation="fade">
          <div className="text-center mb-20">
            <div className="flex justify-center items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
              <h4 className="text-secondary font-bold uppercase tracking-[0.4em] text-[10px]">Kolaborasi Strategis</h4>
              <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-primary mb-6">
              Jejaring Kemitraan & Kolaborasi
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-medium leading-relaxed">
              Kami membangun sinergi kuat bersama berbagai institusi dan produsen material global untuk menjamin setiap proyek memiliki standar kualitas internasional.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-16 items-center max-w-6xl mx-auto">
          {data.partners.map((partner, index) => (
            <ScrollReveal 
              key={partner.id} 
              animation="fade-up" 
              delay={index * 100}
              className="flex justify-center"
            >
              <div className="group relative w-full flex items-center justify-center cursor-pointer py-4">
                {/* 
                  Enhanced Hover Animation:
                  - Start: Grayscale 100%, Opacity 40%, Scale 100%
                  - Hover: Grayscale 0%, Opacity 100%, Scale 110%
                  - Transition: 500ms ease-out for a 'premium' feel
                */}
                <div className="relative transition-transform duration-500 ease-out group-hover:scale-110 will-change-transform">
                  <img 
                    src={partner.logoUrl} 
                    alt={partner.name} 
                    className="h-10 md:h-14 w-auto object-contain filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ease-out"
                    title={partner.name}
                  />
                </div>
                
                {/* Subtle Tooltip Label */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                  <span className="text-[8px] font-black uppercase text-secondary tracking-widest whitespace-nowrap bg-white/80 backdrop-blur-sm px-2 py-1 rounded">
                    {partner.name}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal animation="fade" delay={600}>
          <div className="mt-20 text-center">
            <p className="text-gray-400 text-[10px] font-black tracking-[0.5em] uppercase flex items-center justify-center gap-6">
              <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-gray-200"></span>
              Dan 50+ Brand Terkemuka Lainnya
              <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-gray-200"></span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Partners;