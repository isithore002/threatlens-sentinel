import { useState, useCallback, ReactNode } from 'react';
import { SidebarStateContext } from '@/hooks/useSidebarState';

interface SidebarStateProviderProps {
  children: ReactNode;
}

export function SidebarStateProvider({ children }: SidebarStateProviderProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapsed = useCallback(() => {
    setIsCollapsed(prev => !prev);
  }, []);

  return (
    <SidebarStateContext.Provider value={{ isCollapsed, setIsCollapsed, toggleCollapsed }}>
      {children}
    </SidebarStateContext.Provider>
  );
}
