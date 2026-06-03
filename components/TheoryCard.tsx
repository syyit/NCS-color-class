
import React from 'react';
import { HarmonyType } from '../types';

interface TheoryCardProps {
  type: HarmonyType;
  description: string;
  isActive: boolean;
  onClick: () => void;
}

const TheoryCard: React.FC<TheoryCardProps> = ({ type, description, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl border-2 transition-all text-left ${
        isActive 
        ? 'border-indigo-600 bg-indigo-50 shadow-md ring-2 ring-indigo-200' 
        : 'border-slate-200 hover:border-slate-300 bg-white'
      }`}
    >
      <h3 className="font-bold text-slate-800 mb-1">{type}</h3>
      <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
    </button>
  );
};

export default TheoryCard;
