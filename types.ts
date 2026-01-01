
export enum AppMode {
  STANDARD = 'STANDARD',
  SCIENTIFIC = 'SCIENTIFIC',
  AI = 'AI'
}

export interface CalculationHistory {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  isAI?: boolean;
  explanation?: string[];
}

export interface SmartSolution {
  result: string;
  explanation: string;
  steps: string[];
}
