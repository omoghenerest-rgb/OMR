
import React, { useState, useCallback, useEffect } from 'react';
import { AppMode, CalculationHistory, SmartSolution } from './types';
import Display from './components/Display';
import Keypad from './components/Keypad';
import HistoryPanel from './components/HistoryPanel';
import { solveSmartProblem } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.STANDARD);
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('astra_calc_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('astra_calc_history', JSON.stringify(history));
  }, [history]);

  const handleKeyPress = useCallback((val: string) => {
    if (val === 'CLEAR') {
      setExpression('');
      setResult('');
      return;
    }

    if (val === 'EQUALS') {
      if (!expression) return;
      try {
        // Basic safety check for JS eval
        // In a real app, use a proper parser like math.js
        const sanitized = expression
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/log\(/g, 'Math.log10(')
          .replace(/sqrt\(/g, 'Math.sqrt(')
          .replace(/PI/g, 'Math.PI')
          .replace(/E/g, 'Math.E');
        
        const evalResult = eval(sanitized);
        const finalResult = String(Number.isFinite(evalResult) ? evalResult : 'Error');
        
        setResult(finalResult);
        
        const newHistory: CalculationHistory = {
          id: Date.now().toString(),
          expression,
          result: finalResult,
          timestamp: Date.now(),
        };
        setHistory(prev => [newHistory, ...prev].slice(0, 50));
      } catch (error) {
        setResult('Error');
      }
      return;
    }

    setExpression(prev => prev + val);
  }, [expression]);

  const handleAiSolve = async () => {
    if (!aiInput.trim()) return;
    setIsAiProcessing(true);
    setResult('Analyzing with Gemini...');
    
    try {
      const solution = await solveSmartProblem(aiInput);
      setResult(solution.result);
      
      const newHistory: CalculationHistory = {
        id: Date.now().toString(),
        expression: aiInput,
        result: solution.result,
        timestamp: Date.now(),
        isAI: true,
        explanation: solution.steps
      };
      setHistory(prev => [newHistory, ...prev].slice(0, 50));
    } catch (error: any) {
      setResult(error.message || 'Error occurred');
    } finally {
      setIsAiProcessing(false);
    }
  };

  const selectHistoryItem = (item: CalculationHistory) => {
    setExpression(item.expression);
    setResult(item.result);
    if (item.isAI) {
      setMode(AppMode.AI);
      setAiInput(item.expression);
    } else {
      setMode(AppMode.STANDARD);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar / Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 lg:p-12 relative">
        
        {/* Header Branding */}
        <div className="absolute top-8 left-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/40">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">AstraCalc</h1>
            <p className="text-[10px] uppercase text-indigo-400 font-bold tracking-widest">Neural Precision</p>
          </div>
        </div>

        {/* History Toggle (Mobile/Desktop) */}
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="absolute top-8 right-8 p-3 bg-slate-900 rounded-full border border-slate-800 hover:bg-slate-800 transition-colors z-50 lg:hidden"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>

        {/* Mode Selector */}
        <div className="mb-8 flex p-1 bg-slate-900/80 rounded-2xl border border-slate-800 w-full max-w-md shadow-xl backdrop-blur-md">
          {Object.values(AppMode).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setExpression('');
                setResult('');
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mode === m 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Calculator Body */}
        <div className="w-full max-w-md bg-slate-900/40 p-6 rounded-[2.5rem] border border-slate-800/50 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:shadow-indigo-500/5">
          {mode === AppMode.AI ? (
            <div className="space-y-6">
              <div className="relative">
                <textarea
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask a complex math or logic question..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-32 resize-none transition-all"
                />
                <button
                  onClick={handleAiSolve}
                  disabled={isAiProcessing || !aiInput.trim()}
                  className="absolute bottom-4 right-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 p-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
                >
                  {isAiProcessing ? (
                    <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="bg-slate-950/50 rounded-2xl p-6 border border-slate-800 min-h-[160px]">
                <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">AI Analysis</h3>
                {isAiProcessing ? (
                  <div className="flex flex-col gap-2">
                    <div className="h-4 bg-slate-800 rounded animate-pulse w-3/4" />
                    <div className="h-4 bg-slate-800 rounded animate-pulse w-full" />
                    <div className="h-4 bg-slate-800 rounded animate-pulse w-1/2" />
                  </div>
                ) : (
                  <div className="text-slate-300">
                    {result ? (
                      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <div className="text-2xl font-bold text-white mb-2">{result}</div>
                        {history.find(h => h.expression === aiInput)?.explanation?.map((step, i) => (
                          <div key={i} className="text-sm mb-1 text-slate-400 flex gap-2">
                            <span className="text-indigo-500 shrink-0 font-bold">•</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-600 text-sm italic">Gemini will provide steps and answers here.</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <Display expression={expression} result={result} />
              <Keypad 
                onKeyPress={handleKeyPress} 
                mode={mode === AppMode.SCIENTIFIC ? 'SCIENTIFIC' : 'STANDARD'} 
              />
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 text-xs font-medium tracking-wide">
            POWERED BY <span className="text-indigo-400">GEMINI PRO</span>
          </p>
        </div>
      </main>

      {/* History Side Panel */}
      <aside className={`
        fixed inset-y-0 right-0 w-80 z-40 lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
        ${showHistory ? 'translate-x-0 shadow-2xl shadow-black/50' : 'translate-x-full lg:translate-x-0'}
      `}>
        <HistoryPanel 
          history={history} 
          onSelect={(item) => {
            selectHistoryItem(item);
            setShowHistory(false);
          }}
          onClear={() => setHistory([])}
        />
      </aside>

      {/* Mobile History Backdrop */}
      {showHistory && (
        <div 
          onClick={() => setShowHistory(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </div>
  );
};

export default App;
