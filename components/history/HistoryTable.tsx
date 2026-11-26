"use client";

import {
  Eye,
  Trash2,
  FileSearch,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Link from "next/link";

import type { Analysis } from "@/types/analysis";
import { GOAL_LABELS } from "@/constants/agent";

interface HistoryTableProps {
  analyses: Analysis[];
  totalRecords: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onView: (analysis: Analysis) => void;
  onDelete: (id: string) => void;
  hasFilters: boolean;
}

export default function HistoryTable({
  analyses,
  totalRecords,
  page,
  pageSize,
  onPageChange,
  onView,
  onDelete,
  hasFilters,
}: HistoryTableProps) {
  const totalPages = Math.max(
    1,
    Math.ceil(totalRecords / pageSize)
  );

  if (!analyses.length) {
    return (
      <div className="flex flex-col items-center px-5 py-16 text-center">
        <div className="rounded-full bg-slate-100 p-4 text-slate-400">
          <FileSearch size={30} />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-slate-900">
          {hasFilters
            ? "No matching analyses"
            : "No analysis history"}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          {hasFilters
            ? "Try changing your search or filters."
            : "Run your AI agent to create your first analysis."}
        </p>

        {!hasFilters && (
          <Link
            href="/agent"
            className="mt-5 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-medium text-white"
          >
            Start New Analysis
          </Link>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              {[
                "Job Role",
                "Analysis Type",
                "Match Score",
                "Tools",
                "Created Date",
                "Status",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-xs font-medium text-slate-500"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {analyses.map((analysis) => (
              <tr
                key={analysis.id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">
                    {analysis.jobTitle}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {analysis.company || "Career Analysis"}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <span className="rounded-md bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-600">
                    {GOAL_LABELS[analysis.goal]}
                  </span>
                </td>

                <td className="px-5 py-4">
                  {analysis.matchScore !== undefined ? (
                    <span
                      className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${
                        analysis.matchScore >= 80
                          ? "bg-emerald-50 text-emerald-700"
                          : analysis.matchScore >= 60
                            ? "bg-indigo-50 text-indigo-600"
                            : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {analysis.matchScore}%
                    </span>
                  ) : (
                    <span className="text-slate-400">
                      —
                    </span>
                  )}
                </td>

                <td className="px-5 py-4 text-xs text-slate-500">
                  {analysis.steps.length}
                </td>

                <td className="px-5 py-4 text-xs text-slate-500">
                  {new Date(
                    analysis.createdAt
                  ).toLocaleDateString("en-IN")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                      analysis.status === "completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {analysis.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <button
                      disabled={analysis.status === "failed"}
                      onClick={() => onView(analysis)}
                      aria-label={`View ${analysis.jobTitle}`}
                      className="rounded-md p-2 text-indigo-600 hover:bg-indigo-50 disabled:opacity-40"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => onDelete(analysis.id)}
                      aria-label={`Delete ${analysis.jobTitle}`}
                      className="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4">
        <p className="text-xs text-slate-500">
          Showing {(page - 1) * pageSize + 1}–
          {Math.min(page * pageSize, totalRecords)} of{" "}
          {totalRecords} analyses
        </p>

        <div className="flex items-center gap-3">
          <button
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="rounded-md border border-slate-200 p-2 text-slate-600 disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="text-xs font-medium text-slate-600">
            {page} / {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className="rounded-md border border-slate-200 p-2 text-slate-600 disabled:opacity-30"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}