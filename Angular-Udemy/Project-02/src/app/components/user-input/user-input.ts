import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentsService } from '../../services/investments-service';
import { InvestmentResults } from '../../models/investment-results';

@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInput {
  investmentsCalcService = inject(InvestmentsService);

  @Output() resultCalculated = new EventEmitter<InvestmentResults[]>();

  enteredInitialInvestment = '';
  enteredAnnualInvestment = '';
  enteredExpectedReturn = '';
  enteredDuration = '';

  onSubmit() {
    this.investmentsCalcService.calculateInvestmentResults({
      initialInvestment: +this.enteredInitialInvestment,
      annualInvestment: +this.enteredAnnualInvestment,
      expectedReturn: +this.enteredExpectedReturn,
      duration: +this.enteredDuration,
    });
    this.resultCalculated.emit(this.investmentsCalcService.resultsData);
  }
}
