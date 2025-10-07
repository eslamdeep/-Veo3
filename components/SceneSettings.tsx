

import React from 'react';
import type { SceneSettings as SceneSettingsType } from '../types';
import { COMMERCIAL_LOCATIONS, SCI_FI_LOCATIONS } from '../constants';

interface SceneSettingsProps {
  settings: SceneSettingsType;
  onSettingsChange: (settings: SceneSettingsType) => void;
}

const SettingInput: React.FC<{
    label: string;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, placeholder, value, onChange }) => (
    <div className="flex-1 min-w-[150px]">
        <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg p-2.5 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 placeholder-gray-500"
        />
    </div>
);

export const SceneSettings: React.FC<SceneSettingsProps> = ({ settings, onSettingsChange }) => {
  const handleInputChange = (field: keyof SceneSettingsType) => (e: React.ChangeEvent<HTMLInputElement>) => {
    onSettingsChange({ ...settings, [field]: e.target.value });
  };

  const handleLocationSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    // If user selects 'Other', we clear the location to allow for custom input.
    // Otherwise, we set the selected location.
    onSettingsChange({ ...settings, location: value === 'Other' ? '' : value });
  };
  
  const handleCustomLocationInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSettingsChange({ ...settings, location: e.target.value });
  };
  
  // Determine if the current location is one of the predefined options.
  // If not, we treat it as a custom location and set the dropdown to 'Other'.
  const allLocations = [...COMMERCIAL_LOCATIONS, ...SCI_FI_LOCATIONS];
  const selectedLocationValue = allLocations.some(loc => loc.value === settings.location)
    ? settings.location
    : 'Other';

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        إعدادات المشهد (اختياري)
      </label>
      <div className="flex flex-wrap gap-4 items-end">
        <SettingInput
            label="وقت اليوم"
            placeholder="مثال: شروق الشمس، ليل"
            value={settings.timeOfDay}
            onChange={handleInputChange('timeOfDay')}
        />
        <SettingInput
            label="الطقس"
            placeholder="مثال: ممطر، عاصف"
            value={settings.weather}
            onChange={handleInputChange('weather')}
        />
        <div className="flex-1 min-w-[150px]">
            <label htmlFor="location-select" className="block text-sm font-medium text-gray-300 mb-1">الموقع</label>
            <select
                id="location-select"
                value={selectedLocationValue}
                onChange={handleLocationSelectChange}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg p-2.5 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
            >
                <option value="">اختر موقعًا</option>
                <optgroup label="مواقع تجارية وواقعية">
                    {COMMERCIAL_LOCATIONS.filter(o => o.value !== "" && o.value !== "Other").map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </optgroup>
                <optgroup label="مواقع خيال علمي">
                    {SCI_FI_LOCATIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </optgroup>
                <option value="Other">آخر (مخصص)</option>
            </select>
        </div>
        {selectedLocationValue === 'Other' && (
            <div className="flex-1 min-w-[150px] w-full">
                <label htmlFor="custom-location-input" className="block text-sm font-medium text-gray-300 mb-1 sr-only">الموقع المخصص</label>
                <input
                    id="custom-location-input"
                    type="text"
                    placeholder="أدخل موقعًا مخصصًا هنا..."
                    value={settings.location}
                    onChange={handleCustomLocationInputChange}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg p-2.5 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 placeholder-gray-500"
                    aria-label="Custom location"
                />
            </div>
        )}
      </div>
    </div>
  );
};