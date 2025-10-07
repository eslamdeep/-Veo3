import React from 'react';
import type { Character } from '../types';

interface CharacterInputProps {
  characters: Character[];
  onCharactersChange: (characters: Character[]) => void;
}

export const CharacterInput: React.FC<CharacterInputProps> = ({ characters, onCharactersChange }) => {
  const addCharacter = () => {
    onCharactersChange([...characters, { id: Date.now().toString(), name: '', description: '' }]);
  };

  const removeCharacter = (id: string) => {
    onCharactersChange(characters.filter((char) => char.id !== id));
  };

  const updateCharacter = (id: string, field: 'name' | 'description', value: string) => {
    onCharactersChange(
      characters.map((char) => (char.id === id ? { ...char, [field]: value } : char))
    );
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-300 mb-2">
        الشخصيات (اختياري)
      </label>
      {characters.map((character) => (
        <div key={character.id} className="p-4 bg-gray-900/50 border border-gray-700 rounded-lg flex flex-col sm:flex-row gap-4 items-center">
          <input
            type="text"
            placeholder="اسم الشخصية"
            value={character.name}
            onChange={(e) => updateCharacter(character.id, 'name', e.target.value)}
            className="flex-1 w-full sm:w-auto bg-gray-800 border border-gray-600 rounded-md p-2 text-gray-100 focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
          />
          <input
            type="text"
            placeholder="وصف مختصر للشخصية (ملابس، شكل، ...)"
            value={character.description}
            onChange={(e) => updateCharacter(character.id, 'description', e.target.value)}
            className="flex-grow-[2] w-full sm:w-auto bg-gray-800 border border-gray-600 rounded-md p-2 text-gray-100 focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
          />
          <button
            onClick={() => removeCharacter(character.id)}
            className="px-3 py-2 text-sm font-medium text-red-400 bg-red-900/40 hover:bg-red-900/60 rounded-md transition-colors w-full sm:w-auto"
          >
            حذف
          </button>
        </div>
      ))}
      <button
        onClick={addCharacter}
        className="text-teal-400 hover:text-teal-300 transition-colors font-medium text-sm"
      >
        + إضافة شخصية أخرى
      </button>
    </div>
  );
};
