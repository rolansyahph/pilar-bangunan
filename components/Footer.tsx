import React from 'react';
import { HardHat, Facebook, Instagram, Linkedin, Lock } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { useData } from '../contexts/DataContext';

interface FooterProps {
  onAdminClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  const { data } = useData();
  
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-secondary p-2 rounded-lg">
                <HardHat className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-heading font-bold text-white tracking-wide">
                PILAR <span className="text-secondary">BANGUNAN</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Partner konstruksi terpercaya yang mengutamakan kualitas, ketepatan waktu, dan kepuasan pelanggan dalam setiap proyek pembangunan.
            </p>
            <div className="flex gap-4" aria-label="Media Sosial">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Kunjungi Facebook kami">
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Kunjungi Instagram kami">
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Kunjungi LinkedIn kami">
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Links */}
          <nav aria-label="Tautan Cepat">
            <h4 className="text-lg font-bold mb-6 text-white">Navigasi</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-secondary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Daftar Layanan Footer">
            <h4 className="text-lg font-bold mb-6 text-white">Layanan</h4>
            <ul className="space-y-3">
              {data.services.slice(0, 5).map(service => (
                <li key={service.id}><a href="#services" className="text-gray-400 hover:text-secondary transition-colors text-sm">{service.title}</a></li>
              ))}
            </ul>
          </nav>

          {/* Newsletter (Mockup) */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Berlangganan</h4>
            <p className="text-gray-400 text-sm mb-4">Dapatkan tips seputar konstruksi dan promo menarik.</p>
            <form className="flex flex-col gap-2">
              <label htmlFor="newsletter-email" className="sr-only">Alamat Email</label>
              <input 
                id="newsletter-email"
                type="email" 
                placeholder="Email Anda" 
                className="bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-secondary text-sm" 
              />
              <button className="bg-secondary hover:bg-amber-600 text-white font-bold py-3 rounded-lg transition-colors text-sm">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Pilar Bangunan. All rights reserved.
          </p>
          <nav className="flex gap-6 items-center" aria-label="Tautan Hukum">
            <a href="#" className="text-gray-500 hover:text-white text-xs">Privacy Policy</a>
            <button onClick={onAdminClick} className="text-gray-500 hover:text-secondary text-xs flex items-center gap-1" aria-label="Akses Panel Admin">
              <Lock size={10} aria-hidden="true" /> Admin
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;