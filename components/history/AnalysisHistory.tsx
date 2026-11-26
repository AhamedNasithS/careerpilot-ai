"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Plus,
  Trash2,
  History,
  HardDrive,
  ShieldCheck,
} from "lucide-react";

import { useAnalysisStore } from "@/store/useAnalysisStore";
import { GOAL_LABELS } from "@/constants/agent";
import type { Analysis } from "@/types/analysis";

import HistoryStats from "./HistoryStats";
import HistoryFilters, {
  type GoalFilter,
  type StatusFilter,
  type SortOrder,
} from "./HistoryFilters";

import HistoryTable from "./HistoryTable";
import DeleteConfirmation from "./DeleteConfirmation";

const PAGE_SIZE = 8;

type DeleteTarget =
  | { type: "single"; id: string }
  | { type: "all" }
  | null;

export default function AnalysisHistory() {
  const router = useRouter();

  const analyses = useAnalysisStore(
    (state) => state.analyses
  );

  const setCurrentAnalysis = useAnalysisStore(
    (state) => state.setCurrentAnalysis
  );

  const deleteAnalysis = useAnalysisStore(
    (state) => state.deleteAnalysis
  );

  const clearHistory = useAnalysisStore(
    (state) => state.clearHistory
  );

  const [search, setSearch] = useState("");
  const [goal, setGoal] = useState<GoalFilter>("all");
  const [status, setStatus] =
    useState<StatusFilter>("all");

  const [sort, setSort] = useState<SortOrder>("latest");
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] =
    useState<DeleteTarget>(null);

  const filteredAnalyses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return analyses
      .filter((analysis) => {
        const matchesSearch = [
          analysis.jobTitle,
          analysis.company || "",
          GOAL_LABELS[analysis.goal],
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

        const matchesGoal =
          goal === "all" || analysis.goal === goal;

        const matchesStatus =
          status === "all" || analysis.status === status;

        return (
          matchesSearch &&
          matchesGoal &&
          matchesStatus
        );
      })
      .sort((a, b) => {
        const first = new Date(a.createdAt).getTime();
        const second = new Date(b.createdAt).getTime();

        return sort === "latest"
          ? second - first
          : first - second;
      });
  }, [analyses, search, goal, status, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAnalyses.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedAnalyses = filteredAnalyses.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleView(analysis: Analysis) {
    setCurrentAnalysis(analysis);
    router.push("/results");
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;

    if (deleteTarget.type === "all") {
      clearHistory();
      setPage(1);
    } else {
      deleteAnalysis(deleteTarget.id);
    }

    setDeleteTarget(null);
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <History
              size={22}
              className="text-indigo-600"
            />

            <h1 className="text-2xl font-bold text-slate-900">
              Analysis History & Audits
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Review and manage your previous AI agent
            executions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            disabled={!analyses.length}
            onClick={() =>
              setDeleteTarget({ type: "all" })
            }
            className="flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-40"
          >
            <Trash2 size={15} />
            Clear History
          </button>

          <Link
            href="/agent"
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-indigo-700"
          >
            <Plus size={16} />
            New Analysis
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <HistoryStats analyses={analyses} />

      {/* Filters and table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <HistoryFilters
          search={search}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          goal={goal}
          onGoalChange={(value) => {
            setGoal(value);
            setPage(1);
          }}
          status={status}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          sort={sort}
          onSortChange={(value) => {
            setSort(value);
            setPage(1);
          }}
        />

        <HistoryTable
          analyses={paginatedAnalyses}
          totalRecords={filteredAnalyses.length}
          page={currentPage}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
          onView={handleView}
          onDelete={(id) =>
            setDeleteTarget({ type: "single", id })
          }
          hasFilters={
            !!search.trim() ||
            goal !== "all" ||
            status !== "all"
          }
        />
      </section>

      {/* Information cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <HardDrive
              size={18}
              className="text-indigo-600"
            />

            <h3 className="text-sm font-semibold text-slate-900">
              Local Data Storage
            </h3>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Your analysis history is stored in this
            browser using LocalStorage. No external
            database is required.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={18}
              className="text-emerald-600"
            />

            <h3 className="text-sm font-semibold text-slate-900">
              Data Management
            </h3>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            You can remove saved analyses at any time.
            Resume and job data submitted to the agent
            are processed by the external AI provider.
          </p>
        </div>
      </div>

      <DeleteConfirmation
        open={deleteTarget !== null}
        title={
          deleteTarget?.type === "all"
            ? "Clear all analysis history?"
            : "Delete this analysis?"
        }
        description={
          deleteTarget?.type === "all"
            ? "All locally saved analyses will be permanently removed from this browser."
            : "This analysis and its saved results will be removed from this browser."
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}