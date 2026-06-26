import { Component, Input } from '@angular/core';
import { InvestmentResults } from '../../models/investment-results';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-result',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-result.html',
  styleUrl: './investment-result.css',
})
export class InvestmentResult {
  @Input() finalResults?: InvestmentResults[];

  get results() {
    if (!this.finalResults) {
      return [];
    }
    return this.finalResults;
  }
}
