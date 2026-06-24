import { IN_HAND_FACTOR } from "../constants/salary";
import type { SalaryInput, SalaryResult } from "../types/salary";

const roundToTwoDecimals = (value: number): number => {
  return Math.round(value * 100) / 100;
};

export const calculateSalary = (input: SalaryInput): SalaryResult => {
  const currentBase = Number(input.currentBase) || 0;
  const currentVariable = Number(input.currentVariable) || 0;
  const currentEquity = Number(input.currentEquity) || 0;

  const newVariable = Number(input.newVariable) || 0;
  const newEquity = Number(input.newEquity) || 0;

  const currentCTC = currentBase + currentVariable + currentEquity;

  let calculatedNewBase = 0;
  let calculatedHikePercentage = 0;

  if (input.calculationMode === "NEW_BASE") {
    calculatedNewBase = Number(input.newBase) || 0;

    calculatedHikePercentage =
      currentBase > 0
        ? ((calculatedNewBase - currentBase) / currentBase) * 100
        : 0;
  }

  if (input.calculationMode === "HIKE_PERCENTAGE") {
    calculatedHikePercentage = Number(input.hikePercentage) || 0;

    calculatedNewBase =
      currentBase > 0 ? currentBase * (1 + calculatedHikePercentage / 100) : 0;
  }

  const monthlyInHand = (calculatedNewBase * IN_HAND_FACTOR) / 12;

  const newCTC = calculatedNewBase + newVariable + newEquity;

  const ctcHikePercentage =
    currentCTC > 0 ? ((newCTC - currentCTC) / currentCTC) * 100 : 0;

  return {
    currentCTC: roundToTwoDecimals(currentCTC),
    newBase: roundToTwoDecimals(calculatedNewBase),
    hikePercentage: roundToTwoDecimals(calculatedHikePercentage),
    monthlyInHand: roundToTwoDecimals(monthlyInHand),
    newCTC: roundToTwoDecimals(newCTC),
    ctcHikePercentage: roundToTwoDecimals(ctcHikePercentage),
  };
};
