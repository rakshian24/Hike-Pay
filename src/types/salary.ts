export type CalculationMode = "NEW_BASE" | "HIKE_PERCENTAGE";

export type SalaryInput = {
  currentBase: number;
  currentVariable: number;
  currentEquity: number;

  calculationMode: CalculationMode;

  newBase: number;
  hikePercentage: number;

  newVariable: number;
  newEquity: number;
};

export type SalaryResult = {
  currentCTC: number;
  newBase: number;
  hikePercentage: number;
  monthlyInHand: number;
  newCTC: number;
  ctcHikePercentage: number;
};

export type SavedCalculation = {
  id: string;
  createdAt: string;
  input: SalaryInput;
  result: SalaryResult;
};
