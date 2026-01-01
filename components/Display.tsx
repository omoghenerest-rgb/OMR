
import React from 'react';

interface DisplayProps {
  expression: string;
  result: string;
  isAI?: boolean;
}

const Display: React.FC<DisplayProps> = ({ expression, result, isAI }) => {
  return (
    <div className="w-full bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 mb-6 flex flex-col items-end justify-end border border-slate-700/50 min-h-[160px] shadow-inner">
      <div className="text-slate-400 text-lg mono truncate w-full text-right mb-2">
        {isAI ? 'Astra AI Query' : expression || '0'}
      </div>
      <div className={`w-full text-right font-bold truncate transition-all duration-300 ${isAI ? 'text-xl text-indigo-300 whitespace-pre-wrap' : 'text-5xl text-white'}`}>
        {result || '0'}
      </div>
    </div>
  );
};

export default Display;
