import { Injectable, signal } from '@angular/core';
import { InvestmentInputs } from '../models/investment-inputs';
import { InvestmentResults } from '../models/investment-results';

@Injectable({
  providedIn: 'root',
})
export class InvestmentsService {
  // resultsData = signal<
  //   | {
  //       year: number;
  //       interest: number;
  //       valueEndOfYear: number;
  //       annualInvestment: number;
  //       totalInterest: number;
  //       totalAmountInvested: number;
  //     }[]
  //   | undefined
  // >(undefined);

  resultsData: InvestmentResults[] = [];

  calculateInvestmentResults(data: InvestmentInputs) {
    const annualData = [];
    let investmentValue = data.initialInvestment;
    for (let i = 0; i < data.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (data.expectedReturn / 100);
      investmentValue += interestEarnedInYear + data.annualInvestment;
      const totalInterest = investmentValue - data.annualInvestment * year - data.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: data.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: data.initialInvestment + data.annualInvestment * year,
      });
    }

    this.resultsData = annualData;
    console.log(annualData);

    return annualData;
  }
}
