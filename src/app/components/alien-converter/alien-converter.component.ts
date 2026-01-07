import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlienNumeralService } from '../../services/alien-numeral.service';
import {
  ConversionHistory,
  ConversionExample,
  SymbolValues,
} from '../../models/alien-numeral.model';

@Component({
  selector: 'app-alien-converter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alien-converter.component.html',
  styleUrls: ['./alien-converter.component.css'],
})
export class AlienConverterComponent implements OnInit {
  input: string = '';
  result: number | null = null;
  error: string = '';
  history: ConversionHistory[] = [];
  symbolValues: SymbolValues = {};
  symbolEntries: [string, number][] = [];

  examples: ConversionExample[] = [
    { input: 'AAA', result: 3, description: 'A + A + A = 3' },
    { input: 'LBAAA', result: 58, description: 'L + B + A + A + A = 58' },
    { input: 'RCRZCAB', result: 1994, description: 'R + (R-C) + (L-Z) + (B-A) = 1994' },
    { input: 'AB', result: 4, description: 'B - A = 4' },
    { input: 'AZ', result: 9, description: 'Z - A = 9' },
  ];

  constructor(private alienNumeralService: AlienNumeralService) {}

  ngOnInit(): void {
    this.symbolValues = this.alienNumeralService.getSymbolValues();
    this.symbolEntries = Object.entries(this.symbolValues);
  }

  handleConvert(): void {
    const result = this.alienNumeralService.validateInput(this.input);

    if (result.success && result.value !== undefined) {
      this.result = result.value;
      this.error = '';

      this.history.unshift({
        input: this.input.toUpperCase(),
        result: result.value,
        timestamp: new Date(),
      });

      if (this.history.length > 5) {
        this.history.pop();
      }
    } else {
      this.result = null;
      this.error = result.error || '';
    }
  }

  handleExampleClick(example: string): void {
    this.input = example;
    this.error = '';
    this.result = null;
  }

  onInputChange(): void {
    this.input = this.input.toUpperCase();
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.handleConvert();
    }
  }
}
