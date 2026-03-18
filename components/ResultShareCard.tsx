"use client";

import { useRef, useState } from "react";
import IncomeDistributionGraph from "@/components/IncomeDistributionGraph";
import { exportElementAsPng } from "@/lib/exportImage";

type ReferenceMarker = {
  percent: number;
  salary: number;
};

type ResultShareCardProps = {
  annualSalaryLabel: string;
  percentile: number;
  percentileLabel: string;
  closestSalaryLabel: string;
  referenceLevels: ReferenceMarker[];
};

export default function ResultShareCard({
  annualSalaryLabel,
  percentile,
  percentileLabel,
  closestSalaryLabel,
  referenceLevels,
}: ResultShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleExport = async () => {
    setErrorMessage("");

    if (!cardRef.current) {
      setErrorMessage("결과 카드를 찾지 못했습니다.");
      return;
    }

    try {
      setIsExporting(true);
      await exportElementAsPng(cardRef.current, "income-percentile-result.png");
    } catch {
      setErrorMessage("이미지 저장에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div
        ref={cardRef}
        className="rounded-[2rem] bg-gradient-to-br from-ink via-slate-800 to-slate-900 p-6 text-white sm:p-7"
      >
        <div className="space-y-3">
          <p className="text-sm font-semibold text-teal-100">연봉 {annualSalaryLabel}</p>
          <p className="text-sm tracking-[0.15em] text-teal-100">대한민국 근로소득자 기준</p>
          <p className="text-4xl font-bold sm:text-5xl">{percentileLabel}</p>
          <p className="text-sm leading-6 text-slate-200 sm:text-base">
            가장 가까운 평균 연봉 기준은 {closestSalaryLabel}입니다.
          </p>
        </div>

        <div className="mt-6 rounded-[1.75rem] bg-white p-5 text-ink sm:p-6">
          <IncomeDistributionGraph
            percentile={percentile}
            percentileLabel={percentileLabel}
            referenceLevels={referenceLevels}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleExport}
        disabled={isExporting}
        className="inline-flex w-full items-center justify-center rounded-2xl bg-ink px-4 py-4 text-base font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isExporting ? "이미지 준비 중..." : "결과 이미지 저장"}
      </button>

      {errorMessage ? <p className="text-sm text-amber-700">{errorMessage}</p> : null}
    </div>
  );
}
