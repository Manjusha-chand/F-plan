import React from 'react';
import { Home, Info, Building, Mail, Menu, History } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  onToggleHistory: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onToggleHistory }) => {
  return (
    <header className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Building className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Floor Plan Generator
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="flex items-center space-x-1 text-gray-700 hover:text-blue-500 transition-colors">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-700 hover:text-blue-500 transition-colors">
              <Info className="w-4 h-4" />
              <span>About</span>
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-700 hover:text-blue-500 transition-colors">
              <Building className="w-4 h-4" />
              <span>Generate Plan</span>
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-700 hover:text-blue-500 transition-colors">
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </a>
            <button
              onClick={onToggleHistory}
              className="flex items-center space-x-1 text-gray-700 hover:text-purple-500 transition-colors p-2 rounded-lg hover:bg-purple-50"
            >
              <History className="w-4 h-4" />
              <span>History</span>
            </button>
          </nav>

          {/* Mobile Menu Buttons */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onToggleHistory}
              className="p-2 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors"
            >
              <History className="w-5 h-5" />
            </button>
            <button
              onClick={onToggleSidebar}
              className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;