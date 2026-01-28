import React, { useState, useMemo, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { ArrowUpRight, Filter, Search, X, CheckCircle2, MessageSquare, ArrowRight, Tag, Calendar, MapPin } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { Project } from '../types';

const Portfolio: React.FC = () => {
  const { data } = useData();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Extract unique categories from projects data
  const categories = useMemo(() => {
    const cats = data.projects.map(p => p.category);
    return ['Semua', ...Array.from(new Set(cats))];
  }, [data.projects]);

  // Filter projects based on active category
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Semua') return data.projects;
    return data.projects.filter(p => p.category === activeFilter);
  }, [data.projects, activeFilter]);

  // Handle body scroll locking
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <ScrollReveal animation="fade">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex justify-center items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-secondary"></div>
              <h4 className="text-secondary font-bold uppercase tracking-[0.25em] text-xs">Portofolio Kami</h4>
              <div className="w-8 h-[1px] bg-secondary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-primary mb-6 leading-tight">
              Karya Konstruksi Terbaik
            </h2>
            <p className="text-gray-500 text-lg">
              Eksplorasi berbagai proyek pembangunan dan renovasi yang telah kami selesaikan dengan standar kualitas tinggi.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Controls */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="flex flex-col items-center gap-6 mb-16">
            <nav className="flex flex-wrap justify-center gap-3" aria-label="Filter Portofolio">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  aria-pressed={activeFilter === cat}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border-2 ${
                    activeFilter === cat
                      ? 'bg-primary border-primary text-white shadow-lg'
                      : 'bg-transparent border-gray-100 text-gray-400 hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal 
              key={`${project.id}-${activeFilter}`} 
              animation="fade-up" 
              delay={index * 50}
              className="h-full"
            >
              <div 
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-3xl bg-slate-900 aspect-[4/5] cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-60"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span className="text-secondary text-[10px] font-black uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {project.category}
                  </span>
                  <h3 className="text-white text-2xl font-heading font-bold mb-3 transform transition-transform duration-500">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {project.description}
                  </p>
                </div>

                {/* Arrow Icon */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-xl">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-primary/60 backdrop-blur-md animate-fade-in"
            onClick={() => setSelectedProject(null)}
          >
            <div 
              className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl relative animate-zoom-in"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-red-500 text-white hover:text-white rounded-full transition-all duration-300 z-[110] backdrop-blur-md border border-white/20"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col lg:flex-row min-h-full">
                {/* Project Visual side - Responsive height logic */}
                <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-full aspect-video lg:aspect-auto">
                  <img 
                    src={selectedProject.imageUrl} 
                    alt={selectedProject.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 lg:bottom-12 lg:left-12 lg:right-12">
                    <span className="inline-block bg-secondary text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-lg mb-4">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-black text-white leading-tight">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                {/* Info side */}
                <div className="lg:w-1/2 p-6 md:p-10 lg:p-16">
                  <div className="flex flex-wrap gap-4 md:gap-8 mb-8 pb-8 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-50 flex items-center justify-center text-secondary">
                        <Tag className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <div>
                        <p className="text-[9px] md:text-[10px] uppercase font-bold text-gray-400 tracking-wider">Kategori</p>
                        <p className="text-xs md:text-sm font-bold text-primary">{selectedProject.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-50 flex items-center justify-center text-secondary">
                        <Calendar className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <div>
                        <p className="text-[9px] md:text-[10px] uppercase font-bold text-gray-400 tracking-wider">Selesai</p>
                        <p className="text-xs md:text-sm font-bold text-primary">Agustus 2023</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-50 flex items-center justify-center text-secondary">
                        <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <div>
                        <p className="text-[9px] md:text-[10px] uppercase font-bold text-gray-400 tracking-wider">Lokasi</p>
                        <p className="text-xs md:text-sm font-bold text-primary">Jakarta Raya</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-10">
                    <h4 className="text-secondary font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4">Tentang Proyek</h4>
                    <p className="text-slate-600 text-base md:text-lg leading-relaxed italic">
                      {selectedProject.description}
                    </p>
                    <p className="text-slate-500 mt-6 text-sm md:text-base leading-relaxed">
                      Proyek ini merupakan salah satu perwujudan visi Pilar Bangunan dalam menghadirkan konstruksi yang fungsional, estetik, dan memiliki ketahanan jangka panjang. Kami menggunakan material premium dan teknik pengerjaan terkini untuk memastikan detail yang sempurna.
                    </p>
                  </div>

                  <div className="mb-10">
                    <h4 className="text-primary font-bold uppercase tracking-widest text-[10px] md:text-xs mb-6">Layanan Terkait:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                      {data.services.slice(0, 4).map((srv, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-gray-100">
                          <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                          <span className="text-slate-700 font-medium text-[10px] md:text-xs">{srv.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-8 border-t border-gray-100">
                    <a 
                      href="#contact" 
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 bg-primary text-white text-center py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group text-sm md:text-base"
                    >
                      Mulai Proyek Serupa <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a 
                      href={`https://wa.me/6281234567890?text=Halo Pilar Bangunan, saya ingin bertanya tentang proyek ${selectedProject.title}`}
                      target="_blank"
                      className="flex-1 bg-green-500 text-white text-center py-4 rounded-2xl font-bold hover:bg-green-600 transition-all flex items-center justify-center gap-2 text-sm md:text-base"
                    >
                      <MessageSquare className="w-5 h-5" /> Hubungi Admin
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 font-medium">Belum ada proyek di kategori ini.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;