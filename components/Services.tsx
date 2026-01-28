import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { getIcon } from '../utils/iconMap';
import ScrollReveal from './ScrollReveal';
import { X, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { Service } from '../types';

const Services: React.FC = () => {
  const { data } = useData();
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedService]);

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal>
            <div className="flex justify-center items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-secondary"></div>
              <h4 className="text-secondary font-bold uppercase tracking-[0.25em] text-xs">Layanan Kami</h4>
              <div className="w-8 h-[1px] bg-secondary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-primary mb-6 leading-tight">
              Solusi Konstruksi Terintegrasi
            </h2>
            <p className="text-gray-500 text-lg">
              Kami menyediakan ekosistem layanan lengkap mulai dari perencanaan arsitektur hingga serah terima kunci.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.services.map((service, index) => (
            <ScrollReveal 
              key={service.id} 
              animation="fade-up" 
              delay={index * 100}
              className="h-full"
            >
              <div 
                onClick={() => setSelectedService(service)}
                className="h-full bg-white p-10 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-3 group cursor-pointer relative overflow-hidden"
              >
                {/* Decorative background element */}
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-slate-50 rounded-full group-hover:bg-secondary/10 transition-colors duration-500"></div>
                
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-secondary transition-all duration-500 group-hover:rotate-6 shadow-sm group-hover:shadow-lg group-hover:shadow-secondary/30">
                  {getIcon(service.icon, "w-8 h-8 text-secondary group-hover:text-white transition-colors")}
                </div>
                
                <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed text-sm mb-8 line-clamp-3">
                  {service.description}
                </p>

                <div className="flex items-center text-primary font-black text-xs uppercase tracking-widest gap-2 group-hover:gap-4 transition-all duration-300">
                  Detail Layanan <ArrowRight className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-primary/40 backdrop-blur-md transition-all duration-500 animate-fade-in">
          <div 
            className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl relative animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-3 bg-slate-100 hover:bg-red-500 hover:text-white rounded-full transition-all duration-300 z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col lg:flex-row h-full">
              {/* Left Side: Visual/Header */}
              <div className="lg:w-2/5 bg-slate-900 p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                <div className="w-24 h-24 bg-secondary rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-secondary/40 rotate-3 animate-pulse">
                  {getIcon(selectedService.icon, "w-12 h-12 text-white")}
                </div>
                <h2 className="text-3xl font-heading font-black text-white mb-4 relative z-10">
                  {selectedService.title}
                </h2>
                <div className="w-16 h-1 bg-secondary rounded-full relative z-10"></div>
              </div>

              {/* Right Side: Content */}
              <div className="lg:w-3/5 p-8 md:p-16">
                <h4 className="text-secondary font-bold uppercase tracking-widest text-xs mb-6">Tentang Layanan</h4>
                <p className="text-slate-600 text-lg leading-relaxed mb-10">
                  {selectedService.description} Kami memastikan setiap aspek dari <strong>{selectedService.title}</strong> ditangani oleh tenaga ahli bersertifikat dengan pengawasan ketat untuk menjamin kepuasan Anda.
                </p>

                <div className="space-y-4 mb-12">
                  <h5 className="font-bold text-primary text-sm uppercase tracking-widest mb-4">Keunggulan Layanan:</h5>
                  {[
                    "Konsultasi Desain & Anggaran Gratis",
                    "Pilihan Material Berstandar SNI",
                    "Laporan Progres Mingguan Transparan",
                    "Garansi Pemeliharaan Pasca Proyek"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-slate-700 font-medium text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#contact" 
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-primary text-white text-center py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group"
                  >
                    Minta Penawaran <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href={`https://wa.me/6281234567890?text=Halo Pilar Bangunan, saya tertarik dengan layanan ${selectedService.title}`}
                    target="_blank"
                    className="flex-1 bg-green-500 text-white text-center py-4 rounded-2xl font-bold hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5" /> Chat WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Click outside to close */}
          <div className="absolute inset-0 -z-10" onClick={() => setSelectedService(null)}></div>
        </div>
      )}
    </section>
  );
};

export default Services;