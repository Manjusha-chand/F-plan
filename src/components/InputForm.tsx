import React, { useState } from 'react';
import { Calculator, Home, Palette, Settings, AlertCircle, ChevronDown } from 'lucide-react';

interface FloorConfig {
  bedrooms: string;
  bathrooms: string;
  kitchens: string;
  livingRooms: string;
  balconies: string;
}

interface FormData {
  length: string;
  width: string;
  floors: number;
  groundFloorParking: boolean;
  perFloor: FloorConfig[];
  specialRequirements: string[];
  stylePreference: string;
}

interface InputFormProps {
  onGenerate: (data: FormData) => void;
  isGenerating: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onGenerate, isGenerating }) => {
  const [formData, setFormData] = useState<FormData>({
    length: '',
    width: '',
    floors: 1,
    groundFloorParking: false,
    perFloor: [
      { bedrooms: '3', bathrooms: '2', kitchens: '1', livingRooms: '1', balconies: '1' },
    ],
    specialRequirements: [],
    stylePreference: 'modern'
  });

  const [activeFloor, setActiveFloor] = useState(0);
  const [isSpecialOpen, setIsSpecialOpen] = useState(false);
  const [isStyleOpen, setIsStyleOpen] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    const len = Number(formData.length);
    const wid = Number(formData.width);

    if (!formData.length) {
      nextErrors.length = 'Length is required';
    } else if (Number.isNaN(len) || len <= 0) {
      nextErrors.length = 'Length must be a positive number';
    } else if (len > 1000) {
      nextErrors.length = 'Length seems too large (max 1000 meters)';
    }

    if (!formData.width) {
      nextErrors.width = 'Width is required';
    } else if (Number.isNaN(wid) || wid <= 0) {
      nextErrors.width = 'Width must be a positive number';
    } else if (wid > 1000) {
      nextErrors.width = 'Width seems too large (max 1000 meters)';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onGenerate(formData);
    }
  };

  const handleCheckboxChange = (requirement: string) => {
    setFormData(prev => ({
      ...prev,
      specialRequirements: prev.specialRequirements.includes(requirement)
        ? prev.specialRequirements.filter(req => req !== requirement)
        : [...prev.specialRequirements, requirement]
    }));
  };

  const ensureFloorsLength = (count: number) => {
    setFormData(prev => {
      const next = [...prev.perFloor];
      if (count > next.length) {
        while (next.length < count) {
          next.push({ bedrooms: '3', bathrooms: '2', kitchens: '1', livingRooms: '1', balconies: '1' });
        }
      } else if (count < next.length) {
        next.length = count;
      }
      return { ...prev, perFloor: next, floors: count };
    });
    setActiveFloor((prevActive) => Math.min(prevActive, Math.max(0, count - 1)));
  };

  const updateFloorConfig = (floorIndex: number, key: keyof FloorConfig, value: string) => {
    setFormData(prev => {
      const next = prev.perFloor.map((f, i) => (i === floorIndex ? { ...f, [key]: value } : f));
      return { ...prev, perFloor: next };
    });
  };

  return (
    <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-6 lg:p-8 border border-blue-100/50">
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
          <Settings className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Design Requirements
          </h2>
          <p className="text-sm text-gray-500">Configure your dream home specifications</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
        {/* Site Dimensions */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 sm:p-6 border border-blue-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calculator className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Site Dimensions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Length (meters)</label>
              <input
                type="number"
                value={formData.length}
                onChange={(e) => setFormData(prev => ({ ...prev, length: e.target.value }))}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all ${errors.length ? 'border-red-400 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'}`}
                placeholder="e.g., 30"
                aria-invalid={Boolean(errors.length)}
                aria-describedby={errors.length ? 'length-error' : undefined}
                min={0}
                required
              />
              {errors.length && (
                <div id="length-error" className="mt-2 flex items-center text-sm text-red-600">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  <span>{errors.length}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Width (meters)</label>
              <input
                type="number"
                value={formData.width}
                onChange={(e) => setFormData(prev => ({ ...prev, width: e.target.value }))}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all ${errors.width ? 'border-red-400 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'}`}
                placeholder="e.g., 40"
                aria-invalid={Boolean(errors.width)}
                aria-describedby={errors.width ? 'width-error' : undefined}
                min={0}
                required
              />
              {errors.width && (
                <div id="width-error" className="mt-2 flex items-center text-sm text-red-600">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  <span>{errors.width}</span>
                </div>
              )}
            </div>
          </div>
          {/* Floors & Parking */}
          <div className="mt-4 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Floors</label>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => ensureFloorsLength(Math.max(1, formData.floors - 1))}
                  className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
                >
                  -
                </button>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={formData.floors}
                  onChange={(e) => ensureFloorsLength(Math.min(6, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-24 text-center px-3 py-2 border border-gray-200 rounded-lg bg-white/80"
                />
                <button
                  type="button"
                  onClick={() => ensureFloorsLength(Math.min(6, formData.floors + 1))}
                  className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
                >
                  +
                </button>
              </div>
            </div>
            {formData.floors > 1 && (
              <label className="flex items-center space-x-3 mt-6 md:mt-0 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.groundFloorParking}
                  onChange={(e) => setFormData(prev => ({ ...prev, groundFloorParking: e.target.checked }))}
                  className="w-5 h-5 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
                />
                <span className="text-sm font-semibold text-gray-700">Use ground floor as parking</span>
              </label>
            )}
          </div>
        </div>

        {/* Rooms Per Floor - reduced scrolling via floor selector */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 border border-purple-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Home className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Rooms Per Floor</h3>
            </div>
            {/* Desktop/Tablet: horizontally scrollable tabs */}
            <div className="hidden md:block max-w-full overflow-x-auto no-scrollbar">
              <div className="whitespace-nowrap space-x-2">
                {Array.from({ length: formData.floors }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveFloor(i)}
                    className={`inline-block px-3 py-1.5 rounded-lg text-sm border transition-colors ${activeFloor === i ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-700 border-gray-200 hover:bg-purple-50'}`}
                  >
                    {i === 0 ? 'GF' : `F${i}`}
                  </button>
                ))}
              </div>
            </div>
            {/* Mobile: dropdown floor selector */}
            <div className="md:hidden">
              <label className="sr-only" htmlFor="floor-select">Select floor</label>
              <select
                id="floor-select"
                value={activeFloor}
                onChange={(e) => setActiveFloor(Number(e.target.value))}
                className="px-3 py-2 border border-gray-200 rounded-lg bg-white/80"
              >
                {Array.from({ length: formData.floors }).map((_, i) => (
                  <option key={i} value={i}>{i === 0 ? 'Ground Floor' : `Floor ${i}`}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <fieldset className="col-span-1 md:col-span-2" disabled={formData.groundFloorParking && activeFloor === 0}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bedrooms</label>
                  <select
                    value={formData.perFloor[activeFloor]?.bedrooms ?? '0'}
                    onChange={(e) => updateFloorConfig(activeFloor, 'bedrooms', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bathrooms</label>
                  <select
                    value={formData.perFloor[activeFloor]?.bathrooms ?? '0'}
                    onChange={(e) => updateFloorConfig(activeFloor, 'bathrooms', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all"
                  >
                    {[0, 1, 2, 3, 4].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Kitchens</label>
                  <select
                    value={formData.perFloor[activeFloor]?.kitchens ?? '0'}
                    onChange={(e) => updateFloorConfig(activeFloor, 'kitchens', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all"
                  >
                    {[0, 1, 2].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Living Rooms</label>
                  <select
                    value={formData.perFloor[activeFloor]?.livingRooms ?? '0'}
                    onChange={(e) => updateFloorConfig(activeFloor, 'livingRooms', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all"
                  >
                    {[0, 1, 2].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Balconies (optional)</label>
                  <select
                    value={formData.perFloor[activeFloor]?.balconies ?? '0'}
                    onChange={(e) => updateFloorConfig(activeFloor, 'balconies', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all"
                  >
                    {[0, 1, 2, 3].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>
            {formData.groundFloorParking && activeFloor === 0 && (
              <div className="col-span-2 text-sm text-gray-600 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                Ground floor marked as parking. Room settings are disabled for this floor.
              </div>
            )}
          </div>
        </div>

        {/* Special Requirements (Collapsible) */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-100">
          <button
            type="button"
            onClick={() => setIsSpecialOpen(o => !o)}
            className="w-full flex items-center justify-between px-6 py-4"
          >
            <h3 className="text-lg font-semibold text-gray-800">Special Requirements</h3>
            <ChevronDown className={`w-5 h-5 text-gray-600 transition-transform ${isSpecialOpen ? 'rotate-180' : ''}`} />
          </button>
          {isSpecialOpen && (
            <div className="px-6 pb-6">
              <div className="grid grid-cols-2 gap-4">
                {['Garage', 'Garden', 'Duplex', 'Open Terrace'].map(requirement => (
                  <label key={requirement} className="flex items-center space-x-3 cursor-pointer p-3 rounded-xl hover:bg-white/50 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.specialRequirements.includes(requirement)}
                      onChange={() => handleCheckboxChange(requirement)}
                      className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded-lg focus:ring-green-500"
                    />
                    <span className="text-sm font-semibold text-gray-700">{requirement}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Style Preference (Collapsible) */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-100">
          <button
            type="button"
            onClick={() => setIsStyleOpen(o => !o)}
            className="w-full flex items-center justify-between px-6 py-4"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-pink-100 rounded-lg">
                <Palette className="w-5 h-5 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Style Preference</h3>
            </div>
            <ChevronDown className={`w-5 h-5 text-gray-600 transition-transform ${isStyleOpen ? 'rotate-180' : ''}`} />
          </button>
          {isStyleOpen && (
            <div className="px-6 pb-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'modern', label: 'Modern' },
                  { value: 'traditional', label: 'Traditional' },
                  { value: 'minimalist', label: 'Minimalist' },
                  { value: 'custom', label: 'Custom' }
                ].map(style => (
                  <label key={style.value} className="flex items-center space-x-3 cursor-pointer p-3 rounded-xl hover:bg-white/50 transition-colors">
                    <input
                      type="radio"
                      name="stylePreference"
                      value={style.value}
                      checked={formData.stylePreference === style.value}
                      onChange={(e) => setFormData(prev => ({ ...prev, stylePreference: e.target.value }))}
                      className="w-5 h-5 text-pink-600 bg-gray-100 border-gray-300 focus:ring-pink-500"
                    />
                    <span className="text-sm font-semibold text-gray-700">{style.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isGenerating}
          className={`w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-300 text-lg ${
            isGenerating
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 shadow-xl hover:shadow-2xl'
          }`}
        >
          {isGenerating ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              <span>Generating...</span>
            </div>
          ) : (
            'Generate Floor Plan'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
export type { FormData };