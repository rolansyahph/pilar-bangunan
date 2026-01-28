import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const Contact: React.FC = () => {
  const { data } = useData();
  const { contact } = data;

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <div>
            <h4 className="text-secondary font-bold uppercase tracking-widest text-sm mb-2">Hubungi Kami</h4>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
              Mulai Proyek Impian Anda
            </h2>
            <p className="text-gray-600 mb-8">
              Konsultasikan kebutuhan konstruksi Anda bersama kami. Tim kami siap memberikan solusi terbaik dengan penawaran yang kompetitif.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-lg text-secondary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Kantor Pusat</h5>
                  <p className="text-gray-600 text-sm">{contact.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-lg text-secondary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Telepon & WhatsApp</h5>
                  <p className="text-gray-600 text-sm">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-lg text-secondary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Email</h5>
                  <p className="text-gray-600 text-sm">{contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-lg text-secondary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Jam Operasional</h5>
                  <p className="text-gray-600 text-sm">{contact.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-3xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">No. WhatsApp</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="0812..." />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Layanan yang Dibutuhkan</label>
                <select id="service" className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-gray-600">
                  <option>Bangun Rumah Baru</option>
                  <option>Renovasi Rumah</option>
                  <option>Desain Interior</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan / Detail Proyek</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="Ceritakan sedikit tentang rencana Anda..."></textarea>
              </div>

              <button type="button" className="w-full bg-primary hover:bg-slate-800 text-white font-bold py-4 rounded-lg transition-colors shadow-lg">
                Kirim Pesan
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;