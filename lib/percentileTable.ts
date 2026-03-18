import { cache } from "react";
import { parseIncomeCSV, type IncomePoint } from "@/lib/parseIncome";

export type PercentileTablePoint = {
  percent: number;
  salary: number;
};

const TABLE_STEP = 0.1;
const TABLE_END = 100;

function roundPercent(value: number) {
  return Number.parseFloat(value.toFixed(1));
}

function interpolateSalary(targetPercent: number, points: IncomePoint[]) {
  const exact = points.find((point) => point.percent === targetPercent);

  if (exact) {
    return exact.salary;
  }

  let lower = points[0];
  let upper = points[points.length - 1];

  for (let index = 1; index < points.length; index += 1) {
    const current = points[index];

    if (current.percent >= targetPercent) {
      upper = current;
      lower = points[index - 1];
      break;
    }
  }

  if (upper.percent === lower.percent) {
    return lower.salary;
  }

  const ratio = (targetPercent - lower.percent) / (upper.percent - lower.percent);
  return lower.salary + (upper.salary - lower.salary) * ratio;
}

export const generatePercentileTable = cache(async () => {
  const points = await parseIncomeCSV();
  const table: PercentileTablePoint[] = [];

  for (let current = TABLE_STEP; current <= TABLE_END; current += TABLE_STEP) {
    const percent = roundPercent(current);
    table.push({
      percent,
      salary: interpolateSalary(percent, points),
    });
  }

  return table;
});
