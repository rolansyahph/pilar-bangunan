import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppData, DataContextType } from '../types';
import { DEFAULT_DATA } from '../constants';

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_KEY = 'pilar_bangunan_data_v1';

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to parse saved data', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, isLoaded]);

  const updateData = (newData: Partial<AppData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const resetData = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset semua konten ke default? Perubahan Anda akan hilang.')) {
      setData(DEFAULT_DATA);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <DataContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
