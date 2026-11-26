import {
  History,
  Target,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import type { Analysis } from "@/types/analysis";

interface HistoryStatsProps {
  analyses: Analysis[];
}

export default function HistoryStats({
  analyses,
}: HistoryStatsProps) {
  const completed = analyses.filter(
    (item) => item.status === "completed"
  );

  const failed = analyses.filter(
    (item) => item.status === "failed"
  );

  const scores = completed
    .map((item) => item.matchScore)
    .filter(
      (score): score is number =>
        typeof score === "number" &&
        Number.isFinite(score)
    );

  const averageScore = scores.length
    ? Math.round(
        scores.reduce((sum, score) => sum + score, 0) /
          scores.length
      )
    : null;

  const stats = [
    {
      label: "Total Analyses",
      value: analyses.length,
      icon: History,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "Average Match Score",
      value:
        averageScore === null ? "—" : `${averageScore}%`,
      icon: Target,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "Completed",
      value: completed.length,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Failed",
      value: failed.length,
      icon: AlertCircle,
      color: "text-red-600 bg-red-50",
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-slate-500">
                {stat.label}
              </p>

              <div className={`rounded-lg p-2 ${stat.color}`}>
                <Icon size={18} />
              </div>
            </div>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {stat.value}
            </p>
          </div>
        );
      })}
    </section>
  );
}