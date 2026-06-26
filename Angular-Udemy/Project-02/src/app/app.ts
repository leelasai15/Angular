import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { UserInput } from './components/user-input/user-input';
import { InvestmentResult } from './components/investment-result/investment-result';
import { InvestmentResults } from './models/investment-results';

@Component({
  selector: 'app-root',
  imports: [Header, UserInput, InvestmentResult],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Project-02');

  results?: InvestmentResults[];

  onResultsData(result: InvestmentResults[]) {
    this.results = result;
  }
}
