
import React from 'react';
import type { HistoryEntry } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface PromptHistoryProps {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export const PromptHistory: React.FC<PromptHistoryProps> = ({ history, onSelect, onClear }) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-2xl shadow-xl p-4 sm:p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-200">سجل النصوص</h2>
        <button
          onClick={onClear}
          className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors py-1 px-2 rounded-md hover:bg-red-900/30"
          aria-label="Clear history"
        >
          <TrashIcon />
          <span>مسح السجل</span>
        </button>
      </div>
      <ul className="space-y-3 max-h-72 overflow-y-auto pr-2 -mr-2">
        {history.map((entry) => (
          <li key={entry.id}>
            <button
              onClick={() => onSelect(entry)}
              className="w-full text-left p-4 rounded-lg bg-gray-900/60 hover:bg-gray-700/80 border border-gray-700 hover:border-teal-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <p className="font-semibold text-gray-200 mb-1 truncate">{entry.title}</p>
              <p className="text-sm text-gray-400 truncate">
                {entry.veoPrompt}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                {new Date(entry.id).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' })}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
