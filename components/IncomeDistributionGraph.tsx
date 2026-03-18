type ReferenceMarker = {
  percent: number;
  salary: number;
};

type IncomeDistributionGraphProps = {
  percentile: number;
  percentileLabel: string;
  referenceLevels: ReferenceMarker[];
};

function getIncomePosition(percentile: number) {
  return Math.min(100, Math.max(0, 100 - percentile));
}

function formatReferencePercent(percent: number) {
  return percent % 1 === 0 ? percent.toFixed(0) : percent.toFixed(1);
}

export default function IncomeDistributionGraph({
  percentile,
  percentileLabel,
  referenceLevels,
}: IncomeDistributionGraphProps) {
  const markerPosition = getIncomePosition(percentile);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold tracking-[0.15em] text-slate-400">
        <span>낮은 소득</span>
        <span>높은 소득</span>
      </div>

      <div className="relative px-1 pb-12 pt-7">
        <div className="relative h-3 overflow-hidden rounded-full bg-slate-200">
          <div className="absolute inset-y-0 left-[90%] right-[1%] bg-emerald-200" />
          <div className="absolute inset-y-0 left-[99%] right-0 bg-emerald-500" />
        </div>

        <div
          className="absolute top-0 z-20 -translate-x-1/2"
          style={{ left: `${markerPosition}%` }}
        >
          <div className="flex flex-col items-center">
            <p className="mb-0.5 whitespace-nowrap text-[11px] font-bold text-ink">
              {percentileLabel.replace("상위 ", "").replace("%", "")}%
            </p>
            <div className="text-sm leading-none text-ink">▼</div>
          </div>
        </div>

        {referenceLevels.map((reference) => {
          const position = getIncomePosition(reference.percent);

          return (
            <div
              key={reference.percent}
              className="absolute z-10 -translate-x-1/2"
              style={{
                left: `${position}%`,
                top: "1.6rem",
              }}
            >
              <div className="flex flex-col items-center">
                <div className="h-2.5 w-px bg-slate-400/80" />
                <p className="mt-1 whitespace-nowrap text-[11px] font-semibold text-slate-500">
                  {formatReferencePercent(reference.percent)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
