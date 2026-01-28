import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import ScrollReveal from './ScrollReveal';

const About: React.FC = () => {
  const { data } = useData();
  const { about } = data;

  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="lg:w-1/2 relative">
            <ScrollReveal animation="fade-left">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={about.imageUrl}
                  alt="Construction Team" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-secondary">{about.experienceYears}</div>
                    <div className="text-white text-sm font-medium leading-tight">Tahun<br/>Pengalaman</div>
                  </div>
                </div>
              </div>
              {/* Floating Card */}
              <div className="hidden md:block absolute -bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs transition-transform hover:-translate-y-2 duration-300">
                <p className="font-heading font-bold text-primary text-lg mb-2">Visi Kami</p>
                <p className="text-gray-600 text-sm">{about.vision}</p>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:w-1/2">
            <ScrollReveal animation="fade-right">
              <h4 className="text-secondary font-bold uppercase tracking-widest text-sm mb-2">Tentang Kami</h4>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                {about.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {about.description1}
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                {about.description2}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Tim Profesional Bersertifikat',
                  'Material Berkualitas SNI',
                  'Garansi Pemeliharaan',
                  'Harga Kompetitif & Transparan',
                  'Konsultasi Gratis',
                  'Pengerjaan Tepat Waktu'
                ].map((item, index) => (
                  <ScrollReveal key={index} animation="fade-up" delay={200 + (index * 100)}>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <div className="mt-10">
                <a href="#services" className="group inline-flex items-center gap-2 text-primary font-bold border-b-2 border-secondary hover:text-secondary transition-colors pb-1">
                  Pelajari Layanan Kami <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;