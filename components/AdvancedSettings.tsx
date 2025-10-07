
import React from 'react';
// FIX: Replaced non-existent 'CinematicSettings' with 'PromptOptions' to fix import error.
import type { PromptOptions, StyleOption } from '../types';
import { ARABIC_DIALECTS } from '../constants';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface AdvancedSettingsProps {
  settings: PromptOptions;
  onSettingsChange: (settings: PromptOptions) => void;
}

const SelectOption: React.FC<{
  id: string;
  label: string;
  value: string;
  options: StyleOption[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}> = ({ id, label, value, options, onChange }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
    <select
      id={id}
      value={value}
      onChange={onChange}
      className="w-full max-w-xs bg-gray-900 border border-gray-600 rounded-lg p-2.5 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

export const AdvancedSettings: React.FC<AdvancedSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSettingsChange({ ...settings, dialect: e.target.value });
  };

  return (
    <details className="group border border-gray-700/80 rounded-lg overflow-hidden transition-all duration-300 ease-in-out open:shadow-lg open:shadow-teal-900/20">
      <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800/60 transition-colors">
        <span className="font-medium text-gray-200">إعدادات اللهجة (اختياري)</span>
        <ChevronDownIcon />
      </summary>
      <div className="p-4 border-t border-gray-700/80 bg-gray-900/30">
        <SelectOption id="dialect" label="اللهجة" value={settings.dialect} options={ARABIC_DIALECTS} onChange={handleChange} />
      </div>
    </details>
  );
};
