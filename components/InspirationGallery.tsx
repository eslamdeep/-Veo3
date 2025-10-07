
import React from 'react';
import type { InspirationPreset } from '../types';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface InspirationGalleryProps {
  presets: InspirationPreset[];
  onSelect: (preset: InspirationPreset) => void;
}

export const InspirationGallery: React.FC<InspirationGalleryProps> = ({ presets, onSelect }) => {
  return (
    <details className="group border border-gray-700/80 rounded-lg overflow-hidden transition-all duration-300 ease-in-out open:shadow-lg open:shadow-teal-900/20">
      <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800/60 transition-colors">
        <div className="flex items-center gap-3">
          <LightbulbIcon />
          <span className="font-medium text-gray-200">أفكار ملهمة (اضغط للاختيار وبدء الإنشاء)</span>
        </div>
        <ChevronDownIcon />
      </summary>
      <div className="p-4 border-t border-gray-700/80 bg-gray-900/30">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {presets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelect(preset)}
              className="text-right p-3 rounded-lg bg-gray-800/90 hover:bg-gray-700/80 border border-gray-700 hover:border-teal-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 h-full flex flex-col"
            >
              <h3 className="font-semibold text-gray-200 flex-shrink-0">{preset.title}</h3>
              <p className="text-sm text-gray-400 mt-1 flex-grow">{preset.description}</p>
            </button>
          ))}
        </div>
      </div>
    </details>
  );
};
