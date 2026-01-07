import { Injectable } from '@angular/core';
import { SymbolValues, ConversionResult } from '../models/alien-numeral.model';

@Injectable({
  providedIn: 'root',
})
export class AlienNumeralService {
  private readonly symbolValues: SymbolValues = {
    A: 1,
    B: 5,
    Z: 10,
    L: 50,
    C: 100,
    D: 500,
    R: 1000,
  };

  getSymbolValues(): SymbolValues {
    return this.symbolValues;
  }

  getValidSymbols(): string[] {
    return Object.keys(this.symbolValues);
  }

  alienToInteger(s: string): number {
    let total = 0;

    for (let i = 0; i < s.length; i++) {
      const currentValue = this.symbolValues[s[i]];

      if (i < s.length - 1) {
        const nextValue = this.symbolValues[s[i + 1]];

        if (currentValue < nextValue) {
          total -= currentValue;
        } else {
          total += currentValue;
        }
      } else {
        total += currentValue;
      }
    }
    return total;
  }

  validateInput(input: string): ConversionResult {
    if (!input || input.trim().length === 0) {
      return {
        success: false,
        error: 'กรุณากรอก Alien Numeral',
      };
    }

    const upperInput = input.toUpperCase();
    const validSymbols = this.getValidSymbols();
    const isValid = [...upperInput].every((char) => validSymbols.includes(char));

    if (!isValid) {
      return {
        success: false,
        error: `กรุณาใช้เฉพาะสัญลักษณ์: ${validSymbols.join(', ')}`,
      };
    }

    return {
      success: true,
      value: this.alienToInteger(upperInput),
    };
  }
}
