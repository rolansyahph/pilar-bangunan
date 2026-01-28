
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { 
  Lock, Save, LayoutDashboard, Type, Wrench, 
  Briefcase, MessageSquare, LogOut, RotateCcw, 
  Menu, X, ChevronRight, Image as ImageIcon, Users
} from 'lucide-react';
import { availableIcons, getIcon } from '../../utils/iconMap';

interface AdminPanelProps {
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const { data, updateData, resetData } = useData();
  const [activeTab, setActiveTab] = useState('general');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleHeroChange = (field: string, value: string) => {
    updateData({ hero: { ...data.hero, [field]: value } });
  };

  const handleAboutChange = (field: string, value: string) => {
    updateData({ about: { ...data.about, [field]: value } });
  };

  const handleContactChange = (field: string, value: string) => {
    updateData({ contact: { ...data.contact, [field]: value } });
  };

  // Service Handlers
  const addService = () => {
    const newService = {
      id: Date.now().toString(),
      title: 'Layanan Baru',
      description: 'Deskripsi layanan...',
      icon: 'Home'
    };
    updateData({ services: [...data.services, newService] });
  };

  const updateService = (id: string, field: string, value: string) => {
    const updated = data.services.map(s => s.id === id ? { ...s, [field]: value } : s);
    updateData({ services: updated });
  };

  const deleteService = (id: string) => {
    if(confirm('Hapus layanan ini?')) {
      updateData({ services: data.services.filter(s => s.id !== id) });
    }
  };

  // Project Handlers
  const addProject = () => {
    const newProject = {
      id: Date.now().toString(),
      title: 'Proyek Baru',
      category: 'Residential',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      description: 'Deskripsi proyek...'
    };
    updateData({ projects: [...data.projects, newProject] });
  };

  const updateProject = (id: string, field: string, value: string) => {
    const updated = data.projects.map(p => p.id === id ? { ...p, [field]: value } : p);
    updateData({ projects: updated });
  };

  const deleteProject = (id: string) => {
    if(confirm('Hapus proyek ini?')) {
      updateData({ projects: data.projects.filter(p => p.id !== id) });
    }
  };

  // Partner Handlers
  const addPartner = () => {
    const newPartner = {
      id: Date.now().toString(),
      name: 'Nama Mitra Baru',
      logoUrl: 'https://via.placeholder.com/150x50?text=LOGO'
    };
    updateData({ partners: [...(data.partners || []), newPartner] });
  };

  const updatePartner = (id: string, field: string, value: string) => {
    const updated = data.partners.map(p => p.id === id ? { ...p, [field]: value } : p);
    updateData({ partners: updated });
  };

  const deletePartner = (id: string) => {
    if(confirm('Hapus mitra ini?')) {
      updateData({ partners: data.partners.filter(p => p.id !== id) });
    }
  };

  // Testimonial Handlers
  const addTestimonial = () => {
    const newTestimonial = {
      id: Date.now().toString(),
      name: 'Nama Klien',
      role: 'Pekerjaan',
      content: 'Pelayanan sangat memuaskan...',
      avatar: 'https://randomuser.me/api/portraits/lego/1.jpg'
    };
    updateData({ testimonials: [...data.testimonials, newTestimonial] });
  };

  const updateTestimonial = (id: string, field: string, value: string) => {
    const updated = data.testimonials.map(t => t.id === id ? { ...t, [field]: value } : t);
    updateData({ testimonials: updated });
  };

  const deleteTestimonial = (id: string) => {
    if(confirm('Hapus testimoni ini?')) {
      updateData({ testimonials: data.testimonials.filter(t => t.id !== id) });
    }
  };

  const inputClass = "w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all placeholder-gray-400 text-sm";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";
  const sectionTitleClass = "text-lg font-bold text-slate-800 border-b border-gray-200 pb-3 mb-4";
  const cardClass = "border border-gray-200 p-4 md:p-5 rounded-xl bg-slate-50 flex flex-col sm:flex-row gap-4 items-start shadow-sm hover:shadow-md transition-shadow";

  const navItems = [
    { id: 'general', label: 'Umum & Kontak', icon: Type },
    { id: 'about', label: 'Hero & About', icon: LayoutDashboard },
    { id: 'services', label: 'Layanan', icon: Wrench },
    { id: 'projects', label: 'Portofolio', icon: Briefcase },
    { id: 'partners', label: 'Mitra Kerja', icon: Users },
    { id: 'testimonials', label: 'Testimoni', icon: MessageSquare },
  ];

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* Sidebar Overlay (Mobile) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col shrink-0 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2 tracking-tight">
              <LayoutDashboard className="text-secondary" /> CMS Panel
            </h2>
            <p className="text-xs text-slate-400 mt-1">Pilar Bangunan Admin</p>
          </div>
          <button className="md:hidden" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => handleTabChange(item.id)} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id 
                ? 'bg-secondary text-white font-medium shadow-lg shadow-secondary/20' 
                : 'hover:bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2 bg-slate-900">
           <button onClick={resetData} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg transition-colors">
            <RotateCcw size={16} /> Reset Default
          </button>
          <button onClick={onLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-between md:hidden shrink-0">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-slate-600">
            <Menu size={24} />
          </button>
          <h1 className="font-bold text-slate-800 uppercase tracking-tight text-sm">
            {navItems.find(i => i.id === activeTab)?.label}
          </h1>
          <div className="w-10"></div> {/* Spacer for alignment */}
        </header>

        {/* Content Body */}
        <div className="flex-1 overflow-auto bg-gray-50 p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            <div className="hidden md:flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-slate-800 capitalize tracking-tight">
                {navItems.find(i => i.id === activeTab)?.label}
              </h1>
              <div className="text-sm text-slate-500">
                Terakhir disimpan: Otomatis
              </div>
            </div>
            
            <div className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-200 p-5 md:p-8">
              
              {activeTab === 'general' && (
                <div className="space-y-8">
                  <div>
                    <h3 className={sectionTitleClass}>Informasi Kontak</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className={labelClass}>Email</label>
                        <input type="text" value={data.contact.email} onChange={(e) => handleContactChange('email', e.target.value)} className={inputClass} placeholder="contoh@email.com" />
                      </div>
                      <div>
                        <label className={labelClass}>Telepon</label>
                        <input type="text" value={data.contact.phone} onChange={(e) => handleContactChange('phone', e.target.value)} className={inputClass} placeholder="+62..." />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Alamat Lengkap</label>
                        <input type="text" value={data.contact.address} onChange={(e) => handleContactChange('address', e.target.value)} className={inputClass} placeholder="Jl..." />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Jam Operasional</label>
                        <input type="text" value={data.contact.hours} onChange={(e) => handleContactChange('hours', e.target.value)} className={inputClass} placeholder="Senin - Jumat..." />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'about' && (
                <div className="space-y-10">
                  <div className="space-y-6">
                    <h3 className={sectionTitleClass}>Hero Section</h3>
                    <div>
                      <label className={labelClass}>Tagline (Badge)</label>
                      <input type="text" value={data.hero.tagline} onChange={(e) => handleHeroChange('tagline', e.target.value)} className={inputClass} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className={labelClass}>Headline Baris 1</label>
                        <input type="text" value={data.hero.headlinePart1} onChange={(e) => handleHeroChange('headlinePart1', e.target.value)} className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Headline Highlight</label>
                        <input type="text" value={data.hero.headlineHighlight} onChange={(e) => handleHeroChange('headlineHighlight', e.target.value)} className={inputClass} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Deskripsi Hero</label>
                      <textarea rows={3} value={data.hero.description} onChange={(e) => handleHeroChange('description', e.target.value)} className={inputClass} />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className={sectionTitleClass}>About Section</h3>
                    <div>
                      <label className={labelClass}>Judul Utama</label>
                      <input type="text" value={data.about.title} onChange={(e) => handleAboutChange('title', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Tahun Pengalaman</label>
                      <input type="text" value={data.about.experienceYears} onChange={(e) => handleAboutChange('experienceYears', e.target.value)} className={inputClass} />
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:gap-6">
                      <div>
                        <label className={labelClass}>Paragraf 1</label>
                        <textarea rows={4} value={data.about.description1} onChange={(e) => handleAboutChange('description1', e.target.value)} className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Paragraf 2</label>
                        <textarea rows={4} value={data.about.description2} onChange={(e) => handleAboutChange('description2', e.target.value)} className={inputClass} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Daftar Layanan</h3>
                    <button onClick={addService} className="w-full sm:w-auto bg-secondary text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-amber-600 transition-colors shadow-md shadow-secondary/20 flex items-center justify-center gap-2">
                      <Wrench size={16} /> Tambah Layanan
                    </button>
                  </div>
                  <div className="grid gap-6">
                    {data.services.map((service) => (
                      <div key={service.id} className={cardClass}>
                        <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm shrink-0">
                           {getIcon(service.icon, "w-6 h-6 text-secondary")}
                        </div>
                        <div className="flex-1 space-y-4 w-full">
                           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                             <div className="sm:col-span-2">
                               <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Nama Layanan</label>
                               <input 
                                  type="text" 
                                  value={service.title} 
                                  onChange={(e) => updateService(service.id, 'title', e.target.value)} 
                                  className={inputClass}
                                />
                             </div>
                             <div>
                               <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Ikon</label>
                               <select 
                                  value={service.icon} 
                                  onChange={(e) => updateService(service.id, 'icon', e.target.value)}
                                  className={inputClass}
                                >
                                  {availableIcons.map(icon => <option key={icon} value={icon}>{icon}</option>)}
                                </select>
                             </div>
                           </div>
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Deskripsi</label>
                              <textarea 
                                rows={2}
                                value={service.description} 
                                onChange={(e) => updateService(service.id, 'description', e.target.value)} 
                                className={inputClass}
                              />
                           </div>
                            <div className="flex justify-end">
                              <button onClick={() => deleteService(service.id)} className="text-xs text-red-500 hover:text-red-700 font-bold bg-red-50 px-3 py-1.5 rounded-lg">Hapus</button>
                            </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

               {activeTab === 'projects' && (
                <div className="space-y-6">
                   <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Daftar Proyek</h3>
                    <button onClick={addProject} className="w-full sm:w-auto bg-secondary text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-amber-600 transition-colors shadow-md shadow-secondary/20 flex items-center justify-center gap-2">
                      <Briefcase size={16} /> Tambah Proyek
                    </button>
                  </div>
                  <div className="grid gap-6">
                    {data.projects.map((project) => (
                      <div key={project.id} className={cardClass}>
                        <div className="w-full sm:w-48 h-32 bg-gray-200 rounded-lg overflow-hidden shrink-0 border border-gray-300">
                           <img src={project.imageUrl} className="w-full h-full object-cover" alt="preview" />
                        </div>
                        <div className="flex-1 space-y-4 w-full">
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <div>
                               <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Nama Proyek</label>
                               <input 
                                  type="text" 
                                  value={project.title} 
                                  onChange={(e) => updateProject(project.id, 'title', e.target.value)} 
                                  className={inputClass}
                                />
                             </div>
                             <div>
                               <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Kategori</label>
                               <input 
                                  type="text" 
                                  value={project.category} 
                                  onChange={(e) => updateProject(project.id, 'category', e.target.value)} 
                                  className={inputClass}
                                />
                             </div>
                           </div>
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">URL Gambar</label>
                              <input 
                                type="text" 
                                value={project.imageUrl} 
                                onChange={(e) => updateProject(project.id, 'imageUrl', e.target.value)} 
                                className={inputClass + " text-[10px] font-mono"}
                              />
                           </div>
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Deskripsi</label>
                              <textarea 
                                rows={2}
                                value={project.description} 
                                onChange={(e) => updateProject(project.id, 'description', e.target.value)} 
                                className={inputClass}
                              />
                           </div>
                            <div className="flex justify-end">
                              <button onClick={() => deleteProject(project.id)} className="text-xs text-red-500 hover:text-red-700 font-bold bg-red-50 px-3 py-1.5 rounded-lg">Hapus</button>
                            </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'partners' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Daftar Mitra & Klien</h3>
                    <button onClick={addPartner} className="w-full sm:w-auto bg-secondary text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-amber-600 transition-colors shadow-md shadow-secondary/20 flex items-center justify-center gap-2">
                      <ImageIcon size={16} /> Tambah Mitra
                    </button>
                  </div>
                  <div className="grid gap-6">
                    {(data.partners || []).map((partner) => (
                      <div key={partner.id} className={cardClass}>
                        <div className="w-24 h-16 bg-white p-2 border border-gray-200 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                          <img src={partner.logoUrl} alt="logo" className="max-h-full max-w-full object-contain" />
                        </div>
                        <div className="flex-1 space-y-4 w-full">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Nama Perusahaan</label>
                              <input 
                                type="text" 
                                value={partner.name} 
                                onChange={(e) => updatePartner(partner.id, 'name', e.target.value)} 
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">URL Logo</label>
                              <input 
                                type="text" 
                                value={partner.logoUrl} 
                                onChange={(e) => updatePartner(partner.id, 'logoUrl', e.target.value)} 
                                className={inputClass + " text-[10px] font-mono"}
                              />
                            </div>
                          </div>
                          <div className="flex justify-end">
                            <button onClick={() => deletePartner(partner.id)} className="text-xs text-red-500 hover:text-red-700 font-bold bg-red-50 px-3 py-1.5 rounded-lg">Hapus</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'testimonials' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Daftar Testimoni</h3>
                    <button onClick={addTestimonial} className="w-full sm:w-auto bg-secondary text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-amber-600 transition-colors shadow-md shadow-secondary/20 flex items-center justify-center gap-2">
                      <MessageSquare size={16} /> Tambah Testimoni
                    </button>
                  </div>
                  <div className="grid gap-6">
                    {data.testimonials.map((item) => (
                      <div key={item.id} className={cardClass}>
                        <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm self-center sm:self-start">
                          <img src={item.avatar} alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 space-y-4 w-full">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Nama Klien</label>
                              <input 
                                type="text" 
                                value={item.name} 
                                onChange={(e) => updateTestimonial(item.id, 'name', e.target.value)} 
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Role</label>
                              <input 
                                type="text" 
                                value={item.role} 
                                onChange={(e) => updateTestimonial(item.id, 'role', e.target.value)} 
                                className={inputClass}
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Isi Testimoni</label>
                            <textarea 
                              rows={3}
                              value={item.content} 
                              onChange={(e) => updateTestimonial(item.id, 'content', e.target.value)} 
                              className={inputClass}
                            />
                          </div>
                          <div className="flex justify-end">
                            <button onClick={() => deleteTestimonial(item.id)} className="text-xs text-red-500 hover:text-red-700 font-bold bg-red-50 px-3 py-1.5 rounded-lg">Hapus</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
