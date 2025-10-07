import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="idea-input" className="block text-sm font-medium text-gray-300 mb-2">
        مثال: "مزارع عجوز في حقله عند شروق الشمس" أو "عائلة تتناول العشاء"
      </label>
      <textarea
        id="idea-input"
        rows={3}
        className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 placeholder-gray-500"
        placeholder="أدخل فكرة الفيديو البسيطة هنا..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};