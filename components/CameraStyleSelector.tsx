
import React from 'react';
import type { PromptOptions, StyleOption } from '../types';
import { CAMERA_MOVEMENTS, CAMERA_ANGLES, LIGHTING_STYLES, ARABIC_DIALECTS, FILMING_STYLES } from '../constants';

interface CameraStyleSelectorProps {
  styles: PromptOptions;
  onStylesChange: (styles: PromptOptions) => void;
}

interface SelectOptionProps {
  label: string;
  value: string;
  options: StyleOption[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SelectOption: React.FC<SelectOptionProps> = ({ label, value, options, onChange }) => (
  <div className="flex-1 min-w-[150px]">
    <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
    <select
      value={value}
      onChange={onChange}
      className="w-full bg-gray-900 border border-gray-600 rounded-lg p-2.5 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

export const CameraStyleSelector: React.FC<CameraStyleSelectorProps> = ({ styles, onStylesChange }) => {
  const handleChange = (field: keyof PromptOptions) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    onStylesChange({ ...styles, [field]: e.target.value });
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        خيارات الأسلوب واللهجة
      </label>
      <div className="flex flex-wrap gap-4">
        <SelectOption
          label="الحركة"
          value={styles.movement}
          options={CAMERA_MOVEMENTS}
          onChange={handleChange('movement')}
        />
        <SelectOption
          label="الزاوية"
          value={styles.angle}
          options={CAMERA_ANGLES}
          onChange={handleChange('angle')}
        />
        <SelectOption
          label="الإضاءة"
          value={styles.lighting}
          options={LIGHTING_STYLES}
          onChange={handleChange('lighting')}
        />
         <SelectOption
          label="أسلوب التصوير"
          value={styles.filmingStyle}
          options={FILMING_STYLES}
          onChange={handleChange('filmingStyle')}
        />
        <SelectOption
          label="اللهجة"
          value={styles.dialect}
          options={ARABIC_DIALECTS}
          onChange={handleChange('dialect')}
        />
      </div>
    </div>
  );
};
