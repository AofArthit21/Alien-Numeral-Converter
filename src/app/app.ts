import { Component } from '@angular/core';
import { AlienConverterComponent } from './components/alien-converter/alien-converter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AlienConverterComponent],
  template: '<app-alien-converter></app-alien-converter>',
  styles: [],
})
export class App {
  title = 'alien-numeral-converter';
}
