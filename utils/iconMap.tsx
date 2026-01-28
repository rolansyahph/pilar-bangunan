import React from 'react';
import { Home, PenTool, Wrench, Ruler, ShieldCheck, Truck, HardHat, Hammer, PaintBucket, Briefcase } from 'lucide-react';

export const iconMap: Record<string, React.ComponentType<any>> = {
  Home,
  PenTool,
  Wrench,
  Ruler,
  ShieldCheck,
  Truck,
  HardHat,
  Hammer,
  PaintBucket,
  Briefcase
};

export const getIcon = (name: string, className?: string) => {
  const Icon = iconMap[name] || Home;
  return <Icon className={className} />;
};

export const availableIcons = Object.keys(iconMap);