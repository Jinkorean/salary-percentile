import SalaryInput from "@/app/salary-input";
import ResultShareCard from "@/components/ResultShareCard";
import { formatKoreanMoney } from "@/lib/formatMoney";
import { findPercentile, getReferencePercentiles } from "@/lib/percentileCalc";

const DEFAULT_SALARY = 84_000_000;

type HomePageProps = {
  searchParams?: {
    salary?: string;
  };
};

function parseSalaryParam(rawSalary?: string) {
  if (!rawSalary) {
    return DEFAULT_SALARY;
  }

  const normalized = Number.parseInt(rawSalary.replaceAll(",", "").trim(), 10);

  if (!Number.isFinite(normalized) || normalized <= 0) {
    return DEFAULT_SALARY;
  }

  return normalized;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const submittedSalary = parseSalaryParam(searchParams?.salary);
  const [closestPercentile, referenceLevels] = await Promise.all([
    findPercentile(submittedSalary),
    getReferencePercentiles(),
  ]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <section className="w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-panel backdrop-blur">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div className="space-y-6">
            <div className="space-y-1.5">
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                내 연봉 위치
              </h1>
              <p className="text-sm font-medium text-slate-500">
                국세청 2025 근로소득 자료 기준
              </p>
            </div>

            <form className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/90 p-5 sm:p-6">
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">연봉 입력 (KRW)</span>
                <SalaryInput defaultValue={submittedSalary} />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-ink px-4 py-4 text-base font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200"
              >
                계산하기
              </button>
            </form>

            <ResultShareCard
              annualSalaryLabel={formatKoreanMoney(submittedSalary)}
              percentile={closestPercentile.percent}
              percentileLabel={`상위 ${closestPercentile.percent.toFixed(1)}%`}
              closestSalaryLabel={formatKoreanMoney(closestPercentile.salary)}
              referenceLevels={referenceLevels}
            />
          </div>

          <div className="space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-4 py-3 font-semibold">구간</th>
                      <th className="px-4 py-3 font-semibold">연봉 기준</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {referenceLevels.map((item) => (
                      <tr key={item.percent}>
                        <td className="px-4 py-3 font-medium text-ink">
                          상위 {item.percent.toFixed(item.percent % 1 === 0 ? 0 : 1)}%
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          {formatKoreanMoney(item.salary)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
