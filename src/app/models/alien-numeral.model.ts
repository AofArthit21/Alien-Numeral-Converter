export interface SymbolValues {
  [key: string]: number;
}

export interface ConversionHistory {
  input: string;
  result: number;
  timestamp: Date;
}

export interface ConversionExample {
  input: string;
  result: number;
  description?: string;
}

export interface ConversionResult {
  success: boolean;
  value?: number;
  error?: string;
}
