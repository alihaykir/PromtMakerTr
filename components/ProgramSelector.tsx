
import React from 'react';
import { Program } from '../types';

interface ProgramSelectorProps {
  programs: Program[];
  selectedProgram: Program | null;
  onSelect: (program: Program) => void;
}

const ProgramSelector: React.FC<ProgramSelectorProps> = ({ programs, selectedProgram, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {programs.map((program) => (
        <div
          key={program.id}
          onClick={() => onSelect(program)}
          className={`
            p-6 rounded-xl border-2 
            cursor-pointer transition-all duration-300 ease-in-out
            bg-gray-800/50 backdrop-blur-sm
            hover:bg-gray-700/70 hover:shadow-cyan-500/20 hover:shadow-lg
            ${selectedProgram?.id === program.id 
              ? 'border-cyan-400 shadow-cyan-500/30 shadow-xl' 
              : 'border-gray-700 hover:border-cyan-500'
            }
          `}
        >
          <div className="flex items-center mb-3">
            <img src={program.logo} alt={`${program.name} logo`} className="w-10 h-10 mr-4" />
            <h3 className="text-xl font-bold text-white">{program.name}</h3>
          </div>
          <p className="text-gray-400">{program.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ProgramSelector;
