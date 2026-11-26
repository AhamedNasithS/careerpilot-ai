"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileSearch,
  ArrowRight,
  Eye,
} from "lucide-react";

import { useAnalysisStore } from "@/store/useAnalysisStore";
import type { AgentGoal } from "@/types/analysis";

const goalLabels: Record<AgentGoal, string> = {
  complete: "Complete Analysis",
  resume: "Resume Analysis",
  match: "Job Match",
  "cover-letter": "Cover Letter",
  interview: "Interview Preparation",
  custom: "Custom Analysis",
};

export default function RecentAnalysis() {
  const router = useRouter();

  const analyses = useAnalysisStore(
    (state) => state.analyses
  );

  const setCurrentAnalysis = useAnalysisStore(
    (state) => state.setCurrentAnalysis
  );

  const recentAnalyses = analyses.slice(0, 5);

  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Recent Analysis
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Your latest AI agent activities.
          </p>
        </div>

        <Link
          href="/history"
          className="flex items-center gap-1 text-xs font-semibold text-indigo-600"
        >
          View All
          <ArrowRight size={14} />
        </Link>
      </div>

      {recentAnalyses.length === 0 ? (
        <div className="flex flex-col items-center px-5 py-12 text-center">
          <div className="mb-4 rounded-full bg-slate-100 p-4 text-slate-400">
            <FileSearch size={28} />
          </div>

          <h3 className="text-sm font-semibold text-slate-900">
            No analysis yet
          </h3>

          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Run your first AI agent analysis to discover
            personalized career insights.
          </p>

          <Link
            href="/agent"
            className="mt-5 rounded-md bg-indigo-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-indigo-700"
          >
            Start Analysis
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                {[
                  "Job Role",
                  "Analysis Type",
                  "Match Score",
                  "Date",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3 font-medium"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentAnalyses.map((analysis) => (
                <tr
                  key={analysis.id}
                  className="hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">
                      {analysis.jobTitle}
                    </p>

                    <p className="text-xs text-slate-500">
                      {analysis.company || "General Analysis"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-xs text-slate-600">
                    {goalLabels[analysis.goal]}
                  </td>

                  <td className="px-5 py-4">
                    {analysis.matchScore !== undefined ? (
                      <span className="font-semibold text-indigo-600">
                        {analysis.matchScore}%
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  <td className="px-5 py-4 text-xs text-slate-500">
                    {new Date(
                      analysis.createdAt
                    ).toLocaleDateString("en-IN")}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        analysis.status === "completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {analysis.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      disabled={analysis.status === "failed"}
                      onClick={() => {
                        setCurrentAnalysis(analysis);
                        router.push("/results");
                      }}
                      className="flex items-center gap-1 text-xs font-medium text-indigo-600 disabled:opacity-40"
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}