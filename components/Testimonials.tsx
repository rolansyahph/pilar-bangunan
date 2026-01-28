import React from 'react';
import { useData } from '../contexts/DataContext';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const { data } = useData();
  
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-20 opacity-5">
        <Quote size={400} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h4 className="text-secondary font-bold uppercase tracking-widest text-sm mb-2">Testimoni</h4>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Kata Mereka Tentang Kami
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.testimonials.map((item) => (
            <div key={item.id} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-secondary/50 transition-colors">
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-secondary fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed">
                "{item.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full border-2 border-secondary" />
                <div>
                  <h5 className="font-bold text-white">{item.name}</h5>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;