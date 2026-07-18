'use client';

import React, { createContext, useContext, useState } from 'react';

type AppContextType = {
  isApplyModalOpen: boolean;
  openApplyModal: () => void;
  closeApplyModal: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const openApplyModal = () => setIsApplyModalOpen(true);
  const closeApplyModal = () => setIsApplyModalOpen(false);

  return (
    <AppContext.Provider value={{ isApplyModalOpen, openApplyModal, closeApplyModal }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
