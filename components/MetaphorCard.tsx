
import React from 'react';
import { MetaphorSuggestion } from '../types';

interface MetaphorCardProps {
  suggestion: MetaphorSuggestion;
  isSelected: boolean;
  onSelect: () => void;
}

const MetaphorCard: React.FC<MetaphorCardProps> = ({ suggestion, isSelected, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className={`text-left p-6 rounded-2xl border-2 transition-all duration-300 group ${
        isSelected 
          ? 'border-black bg-white shadow-xl scale-[1.02]' 
          : 'border-transparent bg-gray-50 hover:bg-white hover:shadow-md'
      }`}
    >
      <h3 className="text-xl font-bold mb-3 serif group-hover:text-black transition-colors">
        {suggestion.title}
      </h3>
      <p className="text-gray-600 leading-relaxed text-sm mb-4">
        {suggestion.description}
      </p>
      <div className={`text-xs font-semibold tracking-widest uppercase transition-opacity ${
        isSelected ? 'text-black opacity-100' : 'text-gray-400 opacity-0 group-hover:opacity-100'
      }`}>
        {isSelected ? '✓ Selected' : 'Select Concept'}
      </div>
    </button>
  );
};

export default MetaphorCard;
