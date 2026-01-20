import { createContext, useContext, useState, useCallback } from 'react';

interface SidebarStateContextType {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  toggleCollapsed: () => void;
}

export const SidebarStateContext = createContext<SidebarStateContextType | null>(null);

export function useSidebarState() {
  const context = useContext(SidebarStateContext);
  if (!context) {
    throw new Error('useSidebarState must be used within a SidebarStateProvider');
  }
  return context;
}
