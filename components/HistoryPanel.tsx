
import React from 'react';
import { CalculationHistory } from '../types';

interface HistoryPanelProps {
  history: CalculationHistory[];
  onSelect: (item: CalculationHistory) => void;
  onClear: () => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900/30 backdrop-blur-lg border-l border-slate-800 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-200">History</h2>
        <button 
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-rose-400 uppercase tracking-widest font-semibold transition-colors"
        >
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {history.length === 0 ? (
          <div className="text-center py-12 text-slate-600">
            <p className="text-sm">No recent activity</p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelect(item)}
              className="group p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl cursor-pointer border border-transparent hover:border-slate-700 transition-all"
            >
              <div className="text-xs text-slate-500 mb-1 flex justify-between items-center">
                <span>{item.isAI ? 'AI Insight' : 'Calculation'}</span>
                <span>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="text-sm text-slate-400 mono truncate mb-1">
                {item.expression}
              </div>
              <div className="text-lg font-bold text-indigo-300 mono">
                = {item.result}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
