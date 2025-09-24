import React from 'react';
import { Download, RefreshCw, ImageIcon } from 'lucide-react';

interface OutputSectionProps {
  floorPlanImage: string | null;
  isGenerating: boolean;
  onRegenerate: () => void;
  onDownload: () => void;
}

const OutputSection: React.FC<OutputSectionProps> = ({
  floorPlanImage,
  isGenerating,
  onRegenerate,
  onDownload
}) => {
  return (
    <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-3xl shadow-xl p-8 border border-purple-100/50">
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl">
          <ImageIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Generated Floor Plan
          </h2>
          <p className="text-sm text-gray-500">Your AI-designed floor plan will appear here</p>
        </div>
      </div>

      {/* Image Container */}
      <div className="relative bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 mb-8 min-h-[400px] flex items-center justify-center border-2 border-dashed border-blue-200">
        {isGenerating ? (
          <div className="text-center">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200 border-t-blue-500 mx-auto mb-6"></div>
              <div className="animate-pulse absolute inset-0 rounded-full bg-blue-100/50"></div>
            </div>
            <p className="text-gray-700 font-semibold text-lg">Generating your floor plan...</p>
            <p className="text-sm text-gray-500 mt-2">AI is designing your perfect layout</p>
          </div>
        ) : floorPlanImage ? (
          <img
            src={floorPlanImage}
            alt="Generated Floor Plan"
            className="max-w-full max-h-[400px] rounded-xl shadow-lg border border-gray-200"
          />
        ) : (
          <div className="text-center">
            <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-4">
              <ImageIcon className="w-16 h-16 text-blue-500" />
            </div>
            <p className="text-gray-600 font-semibold text-lg">Your floor plan will appear here</p>
            <p className="text-sm text-gray-500 mt-2">Fill out the form and click generate to start</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-6">
        <button
          onClick={onDownload}
          disabled={!floorPlanImage || isGenerating}
          className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
            !floorPlanImage || isGenerating
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
              : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300 border border-gray-300 hover:shadow-lg transform hover:scale-105'
          }`}
        >
          <Download className="w-5 h-5" />
          <span>Download</span>
        </button>
        <button
          onClick={onRegenerate}
          disabled={!floorPlanImage || isGenerating}
          className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
            !floorPlanImage || isGenerating
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
              : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105'
          }`}
        >
          <RefreshCw className="w-5 h-5" />
          <span>Regenerate</span>
        </button>
      </div>
    </div>
  );
};

export default OutputSection;