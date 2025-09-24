import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onStartDesigning: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onStartDesigning }) => {
  return (
    <section className="relative bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20"></div>
      <div className="absolute inset-0 bg-white/30"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Generate Custom Floor Plans
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Instantly</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Enter your requirements and let AI design your dream home with professional-grade floor plans
          </p>
          <button
            onClick={onStartDesigning}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            <Sparkles className="w-5 h-5" />
            <span>Start Designing</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;