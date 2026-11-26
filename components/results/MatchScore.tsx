interface MatchScoreProps {
  score: number;
}

export default function MatchScore({
  score,
}: MatchScoreProps) {
  const value = Math.min(100, Math.max(0, score));

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (value / 100) * circumference;

  const color =
    value >= 80
      ? "#059669"
      : value >= 60
        ? "#4f46e5"
        : "#d97706";

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-40 w-40">
        <svg
          viewBox="0 0 128 128"
          className="h-full w-full -rotate-90"
        >
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="10"
          />

          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">
            {value}%
          </span>

          <span className="mt-1 text-[10px] font-medium tracking-wider text-slate-500">
            JOB MATCH
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        AI-estimated compatibility
      </p>
    </div>
  );
}