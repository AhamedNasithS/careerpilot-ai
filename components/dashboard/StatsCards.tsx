"use client";

import {
  FileText,
  Target,
  Mail,
  MessagesSquare,
} from "lucide-react";

import { useAnalysisStore } from "@/store/useAnalysisStore";
import type { ToolName } from "@/types/analysis";

const stats = [
  {
    title: "Resumes Analyzed",
    icon: FileText,
    tool: "analyzeResume",
    description: "Completed resume assessments",
  },
  {
    title: "Jobs Evaluated",
    icon: Target,
    tool: "matchJob",
    description: "Job compatibility assessments",
  },
  {
    title: "Cover Letters Generated",
    icon: Mail,
    tool: "generateCoverLetter",
    description: "Personalized applications",
  },
  {
    title: "Interview Sessions",
    icon: MessagesSquare,
    tool: "prepareInterview",
    description: "Interview preparation sessions",
  },
] as const;

export default function StatsCards() {
  const analyses = useAnalysisStore(
    (state) => state.analyses
  );

  function getCount(toolName: ToolName) {
    return analyses.filter(
      (analysis) =>
        analysis.status === "completed" &&
        analysis.steps.some(
          (step) => step.toolName === toolName
        )
    ).length;
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.tool}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-600">
                {stat.title}
              </p>

              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <Icon size={18} />
              </div>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {getCount(stat.tool)}
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              {stat.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}