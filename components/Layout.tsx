import React from 'react';
import NavBar from './NavBar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-darkgreen">
      <NavBar />
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}
