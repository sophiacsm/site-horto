import React from 'react';
import { Search, Menu, X, Leaf, Settings } from 'lucide-react';

interface HeaderProps {
  onSearchChange: (term: string) => void;
  searchTerm: string;
  onMenuToggle: () => void;
  isMenuOpen: boolean;
  onAdminClick?: () => void;
  showAdminButton?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  onSearchChange, 
  searchTerm, 
  onMenuToggle, 
  isMenuOpen,
  onAdminClick,
  showAdminButton = false
}) => {
  return (
    <header className="bg-white shadow-sm border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <img 
              src="https://i.imgur.com/YptfjMG.jpeg" 
              alt="Logo Horto Medicinal" 
              className="h-8 w-8 rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Horto Medicinal Francisco de Assis</h1>
              <p className="text-xs text-gray-600">Universidade Federal de Juiz de Fora</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex space-x-6">
              <a href="#inicio" className="text-gray-700 hover:text-green-600 transition-colors">Início</a>
              <a 
                href="#plantas" 
                onClick={(e) => {
                  e.preventDefault();
                  const plantsSection = document.getElementById('plantas');
                  if (plantsSection) {
                    plantsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer"
              >
                Plantas
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-green-600 transition-colors">Sobre</a>
              <a href="#metodologia" className="text-gray-700 hover:text-green-600 transition-colors">Metodologia</a>
              {showAdminButton && (
                <button
                  onClick={onAdminClick}
                  className="text-gray-700 hover:text-green-600 transition-colors flex items-center space-x-1"
                >
                  <Settings className="h-4 w-4" />
                  <span>Admin</span>
                </button>
              )}
            </nav>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar plantas..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent w-64"
              />
            </div>
          </div>
          
          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar plantas..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent w-full"
              />
            </div>
            <nav className="flex flex-col space-y-2">
              <a href="#inicio" className="text-gray-700 hover:text-green-600 transition-colors py-2">Início</a>
              <a 
                href="#plantas" 
                onClick={(e) => {
                  e.preventDefault();
                  const plantsSection = document.getElementById('plantas');
                  if (plantsSection) {
                    plantsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-gray-700 hover:text-green-600 transition-colors py-2 cursor-pointer"
              >
                Plantas
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-green-600 transition-colors py-2">Sobre</a>
              <a href="#metodologia" className="text-gray-700 hover:text-green-600 transition-colors py-2">Metodologia</a>
              {showAdminButton && (
                <button
                  onClick={onAdminClick}
                  className="text-gray-700 hover:text-green-600 transition-colors py-2 flex items-center space-x-1"
                >
                  <Settings className="h-4 w-4" />
                  <span>Admin</span>
                </button>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;