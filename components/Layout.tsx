
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-blue-50">
      <header className="bg-blue-800 text-white shadow-lg p-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black flex items-center gap-2 tracking-tighter">
            <i className="fas fa-calculator text-blue-300"></i>
            m2計算ツール
          </h1>
        </div>
      </header>

      <main className="flex-grow max-w-4xl w-full mx-auto p-4 pb-24">
        {children}
      </main>

      <footer className="bg-white border-t-2 border-blue-200 p-6 text-center text-blue-900 font-bold text-sm">
        <p className="tracking-widest">&copy;RenOsawa</p>
      </footer>
    </div>
  );
};

export default Layout;
