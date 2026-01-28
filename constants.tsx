
import { AppData } from './types';

export const NAV_LINKS = [
  { name: 'Beranda', href: '#hero' },
  { name: 'Tentang Kami', href: '#about' },
  { name: 'Layanan', href: '#services' },
  { name: 'Portofolio', href: '#portfolio' },
  { name: 'Kontak', href: '#contact' },
];

export const DEFAULT_DATA: AppData = {
  hero: {
    tagline: 'Kontraktor Terpercaya Sejak 2010',
    headlinePart1: 'Membangun Masa Depan',
    headlineHighlight: 'Tanpa Kompromi',
    description: 'Solusi konstruksi terintegrasi untuk hunian impian, gedung komersial, dan renovasi berkualitas dengan jaminan tepat waktu.',
  },
  about: {
    experienceYears: '15+',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    vision: 'Menjadi pemimpin pasar dalam industri konstruksi yang inovatif dan berkelanjutan.',
    title: 'Dedikasi Tanpa Batas Pada Detail Bangunan',
    description1: 'Pilar Bangunan berdiri dengan satu tujuan: Memberikan kualitas konstruksi terbaik yang dapat bertahan melampaui generasi. Kami percaya bahwa setiap inci bangunan adalah representasi dari impian Anda.',
    description2: 'Berbekal pengalaman belasan tahun, kami menggabungkan teknik konstruksi modern dengan ketelitian tradisional untuk menghasilkan karya yang tidak hanya kokoh, tetapi juga memiliki nilai seni tinggi.',
  },
  contact: {
    address: 'Jl. Utama Konstruksi No. 45, Kawasan SCBD, Jakarta 12190',
    phone: '+62 812 8888 9999',
    email: 'hello@pilarbangunan.id',
    hours: 'Senin - Sabtu: 09.00 - 18.00 WIB',
  },
  services: [
    {
      id: '1',
      title: 'Bangun Rumah Baru',
      description: 'Layanan konstruksi rumah dari nol dengan material berkualitas dan tim ahli.',
      icon: 'Home',
    },
    {
      id: '2',
      title: 'Renovasi Rumah',
      description: 'Perbaikan total atau sebagian untuk hunian yang lebih nyaman dan modern.',
      icon: 'Wrench',
    },
    {
      id: '3',
      title: 'Desain Interior & Eksterior',
      description: 'Perencanaan tata ruang yang estetik dan fungsional sesuai impian Anda.',
      icon: 'PenTool',
    },
    {
      id: '4',
      title: 'Pembuatan Gudang & Ruko',
      description: 'Konstruksi bangunan komersial yang kokoh untuk menunjang bisnis Anda.',
      icon: 'Truck',
    },
    {
      id: '5',
      title: 'Perencanaan & RAB',
      description: 'Konsultasi anggaran dan desain teknis yang transparan dan akurat.',
      icon: 'Ruler',
    },
    {
      id: '6',
      title: 'Maintenance Gedung',
      description: 'Layanan perawatan berkala untuk menjaga nilai aset properti Anda.',
      icon: 'ShieldCheck',
    },
  ],
  projects: [
    {
      id: '1',
      title: 'Modern Minimalist House',
      category: 'Residential',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-2a4d04774c13?auto=format&fit=crop&w=800&q=80',
      description: 'Pembangunan rumah tinggal 2 lantai dengan konsep minimalis modern di Jakarta Selatan.',
    },
    {
      id: '2',
      title: 'Luxury Villa Renovation',
      category: 'Renovation',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      description: 'Renovasi total villa dengan penambahan kolam renang dan landscape garden di Bogor.',
    },
    {
      id: '3',
      title: 'Office Interior Design',
      category: 'Interior',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      description: 'Desain interior kantor open-space untuk startup teknologi di Tangerang.',
    },
    {
      id: '4',
      title: 'Industrial Coffee Shop',
      category: 'Commercial',
      imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
      description: 'Pembangunan cafe dengan tema industrial menggunakan material ekspos.',
    },
  ],
  partners: [
    { id: '1', name: 'Constructo Corp', logoUrl: 'https://cdn.worldvectorlogo.com/logos/construction-logo.svg' },
    { id: '2', name: 'Steel Works', logoUrl: 'https://cdn.worldvectorlogo.com/logos/steel-7.svg' },
    { id: '3', name: 'Global Concrete', logoUrl: 'https://cdn.worldvectorlogo.com/logos/cement.svg' },
    { id: '4', name: 'Architectural Group', logoUrl: 'https://cdn.worldvectorlogo.com/logos/arch-1.svg' },
    { id: '5', name: 'Prime Estate', logoUrl: 'https://cdn.worldvectorlogo.com/logos/real-estate-10.svg' },
    { id: '6', name: 'Eco Building', logoUrl: 'https://cdn.worldvectorlogo.com/logos/green-building.svg' },
  ],
  testimonials: [
    {
      id: '1',
      name: 'Budi Santoso',
      role: 'Pemilik Rumah',
      content: 'Sangat puas dengan hasil kerja Pilar Bangunan. Tepat waktu dan hasilnya rapi sekali. Komunikasi tim sangat baik.',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: '2',
      name: 'Siti Aminah',
      role: 'Pengusaha Butik',
      content: 'Renovasi ruko saya berjalan lancar tanpa kendala berarti. Transparansi biaya sangat saya apresiasi.',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: '3',
      name: 'Hendra Wijaya',
      role: 'Developer Properti',
      content: 'Mitra konstruksi yang bisa diandalkan. Kualitas bangunan kokoh dan finishingnya detil.',
      avatar: 'https://randomuser.me/api/portraits/men/85.jpg',
    },
  ],
};
