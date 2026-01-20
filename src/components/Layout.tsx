import { ReactNode } from 'react';
import { SOCSidebar } from './SOCSidebar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen w-full">
      <SOCSidebar />
      <main className="flex-1 ml-[72px] lg:ml-[240px] transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
