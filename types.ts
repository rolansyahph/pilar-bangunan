
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GeneralContent {
  hero: {
    tagline: string;
    headlinePart1: string;
    headlineHighlight: string;
    description: string;
  };
  about: {
    experienceYears: string;
    imageUrl: string;
    vision: string;
    title: string;
    description1: string;
    description2: string;
  };
  contact: {
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
}

export interface AppData extends GeneralContent {
  services: Service[];
  projects: Project[];
  partners: Partner[];
  testimonials: Testimonial[];
}

export interface DataContextType {
  data: AppData;
  updateData: (newData: Partial<AppData>) => void;
  resetData: () => void;
}
