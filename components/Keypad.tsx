
import React from 'react';

// Define the structure for a keypad key to include optional properties like 'wide'
interface KeyConfig {
  label: string;
  value: string;
  type: string;
  wide?: boolean;
}

interface KeypadProps {
  onKeyPress: (key: string) => void;
  mode: 'STANDARD' | 'SCIENTIFIC';
}

const Keypad: React.FC<KeypadProps> = ({ onKeyPress, mode }) => {
  const standardKeys: KeyConfig[] = [
    { label: 'C', value: 'CLEAR', type: 'action' },
    { label: '(', value: '(', type: 'op' },
    { label: ')', value: ')', type: 'op' },
    { label: '/', value: '/', type: 'op' },
    { label: '7', value: '7', type: 'num' },
    { label: '8', value: '8', type: 'num' },
    { label: '9', value: '9', type: 'num' },
    { label: '*', value: '*', type: 'op' },
    { label: '4', value: '4', type: 'num' },
    { label: '5', value: '5', type: 'num' },
    { label: '6', value: '6', type: 'num' },
    { label: '-', value: '-', type: 'op' },
    { label: '1', value: '1', type: 'num' },
    { label: '2', value: '2', type: 'num' },
    { label: '3', value: '3', type: 'num' },
    { label: '+', value: '+', type: 'op' },
    { label: '0', value: '0', type: 'num', wide: true },
    { label: '.', value: '.', type: 'num' },
    { label: '=', value: 'EQUALS', type: 'equals' },
  ];

  const scientificKeys: KeyConfig[] = [
    { label: 'sin', value: 'sin(', type: 'func' },
    { label: 'cos', value: 'cos(', type: 'func' },
    { label: 'tan', value: 'tan(', type: 'func' },
    { label: 'log', value: 'log(', type: 'func' },
    { label: 'π', value: 'PI', type: 'num' },
    { label: 'e', value: 'E', type: 'num' },
    { label: '^', value: '**', type: 'op' },
    { label: '√', value: 'sqrt(', type: 'func' },
  ];

  const keys = mode === 'SCIENTIFIC' ? [...scientificKeys, ...standardKeys] : standardKeys;

  return (
    <div className={`grid gap-3 ${mode === 'SCIENTIFIC' ? 'grid-cols-4 sm:grid-cols-4' : 'grid-cols-4'}`}>
      {keys.map((key, idx) => (
        <button
          key={`${key.value}-${idx}`}
          onClick={() => onKeyPress(key.value)}
          className={`
            h-14 sm:h-16 flex items-center justify-center text-lg font-semibold rounded-xl transition-all active:scale-95
            ${key.type === 'num' ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : ''}
            ${key.type === 'op' ? 'bg-indigo-900/40 text-indigo-300 hover:bg-indigo-900/60' : ''}
            ${key.type === 'func' ? 'bg-cyan-900/40 text-cyan-300 hover:bg-cyan-900/60 text-sm' : ''}
            ${key.type === 'action' ? 'bg-rose-900/40 text-rose-300 hover:bg-rose-900/60' : ''}
            ${key.type === 'equals' ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20' : ''}
            ${key.wide ? 'col-span-2' : ''}
          `}
        >
          {key.label}
        </button>
      ))}
    </div>
  );
};

export default Keypad;
