import { cache } from "react";
import { readFile } from "fs/promises";
import path from "path";

export type IncomePoint = {
  percent: number;
  salary: number;
  people: number;
  totalSalaryMillion: number;
};

function parsePercent(label: string) {
  const match = label.match(/([\d.]+)/);
  return match ? Number.parseFloat(match[1]) : Number.NaN;
}

function parseLine(line: string) {
  return line.split(",").map((column) => column.trim());
}

export const parseIncomeCSV = cache(async () => {
  const filePath = path.join(process.cwd(), "data", "income.csv");
  const csvText = await readFile(filePath, "utf-8");
  const lines = csvText.split(/\r?\n/).filter(Boolean);

  return lines
    .slice(1)
    .map((line) => {
      const [label, peopleRaw, totalSalaryRaw] = parseLine(line);
      const percent = parsePercent(label);
      const people = Number.parseInt(peopleRaw, 10);
      const totalSalaryMillion = Number.parseFloat(totalSalaryRaw);
      const averageSalaryMillion = totalSalaryMillion / people;
      const salary = averageSalaryMillion * 1_000_000;

      return {
        percent,
        salary,
        people,
        totalSalaryMillion,
      } satisfies IncomePoint;
    })
    .filter(
      (row) =>
        Number.isFinite(row.percent) &&
        Number.isFinite(row.salary) &&
        row.percent > 0 &&
        row.salary >= 0,
    )
    .sort((left, right) => left.percent - right.percent);
});
