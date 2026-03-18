import { generatePercentileTable, type PercentileTablePoint } from "@/lib/percentileTable";

const REFERENCE_LEVELS = [50, 20, 10, 5, 1];

export async function findPercentile(salary: number) {
  const table = await generatePercentileTable();

  return table.reduce((best, current) => {
    const currentDistance = Math.abs(current.salary - salary);
    const bestDistance = Math.abs(best.salary - salary);

    if (currentDistance !== bestDistance) {
      return currentDistance < bestDistance ? current : best;
    }

    return current.percent < best.percent ? current : best;
  }, table[0]);
}

export async function getReferencePercentiles() {
  const table = await generatePercentileTable();

  return REFERENCE_LEVELS.map((level) => {
    const match = table.find((point) => point.percent === level);
    return match ?? closestByPercent(level, table);
  });
}

function closestByPercent(targetPercent: number, table: PercentileTablePoint[]) {
  return table.reduce((best, current) => {
    const currentDistance = Math.abs(current.percent - targetPercent);
    const bestDistance = Math.abs(best.percent - targetPercent);
    return currentDistance < bestDistance ? current : best;
  }, table[0]);
}
