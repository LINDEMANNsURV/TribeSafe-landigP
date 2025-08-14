import React from 'react';

const Header = () => {
  return (
    <header className="relative z-50 bg-black/80 backdrop-blur-sm border-b border-orange-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img 
              src="/Logo de TribeSafe avec arbre et bouclier.png" 
              alt="TribeSafe Logo" 
              className="h-10 w-auto"
            />
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-gray-300 hover:text-orange-500 transition-colors font-semibold">
              Features
            </a>
            <a href="#authority" className="text-gray-300 hover:text-orange-500 transition-colors font-semibold">
              Experts
            </a>
            <a href="#access" className="text-gray-300 hover:text-orange-500 transition-colors font-semibold">
              Early Access
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;