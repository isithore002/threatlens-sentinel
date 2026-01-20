import { ReactNode } from 'react';
import { SOCSidebar } from './SOCSidebar';
import { SidebarStateProvider } from './SidebarStateProvider';
import { useSidebarState } from '@/hooks/useSidebarState';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
}

function LayoutContent({ children }: LayoutProps) {
  const { isCollapsed } = useSidebarState();
  
  return (
    <div className="flex min-h-screen w-full">
      <SOCSidebar />
      <main 
        className={cn(
          "flex-1 transition-all duration-300",
          isCollapsed ? "ml-[72px]" : "ml-[240px]"
        )}
      >
        {children}
      </main>
    </div>
  );
}

export function Layout({ children }: LayoutProps) {
  return (
    <SidebarStateProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarStateProvider>
  );
}
