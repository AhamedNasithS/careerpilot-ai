"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import { GOAL_LABELS } from "@/constants/agent";
import type { AgentGoal } from "@/types/analysis";

export type GoalFilter = AgentGoal | "all";

export type StatusFilter =
  | "all"
  | "completed"
  | "failed";

export type SortOrder = "latest" | "oldest";

interface HistoryFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;

  goal: GoalFilter;
  onGoalChange: (value: GoalFilter) => void;

  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;

  sort: SortOrder;
  onSortChange: (value: SortOrder) => void;
}

export default function HistoryFilters({
  search,
  onSearchChange,
  goal,
  onGoalChange,
  status,
  onStatusChange,
  sort,
  onSortChange,
}: HistoryFiltersProps) {
  const selectClass =
    "rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600 outline-none focus:border-indigo-500";

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
      <div className="relative min-w-[200px] flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={search}
          aria-label="Search analyses"
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Search by job title or company..."
          className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SlidersHorizontal
          size={16}
          className="text-slate-400"
        />

        <select
          aria-label="Filter analysis type"
          value={goal}
          onChange={(event) =>
            onGoalChange(event.target.value as GoalFilter)
          }
          className={selectClass}
        >
          <option value="all">All Analysis Types</option>

          {Object.entries(GOAL_LABELS).map(
            ([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            )
          )}
        </select>

        <select
          aria-label="Filter execution status"
          value={status}
          onChange={(event) =>
            onStatusChange(
              event.target.value as StatusFilter
            )
          }
          className={selectClass}
        >
          <option value="all">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>

        <select
          aria-label="Sort analyses"
          value={sort}
          onChange={(event) =>
            onSortChange(event.target.value as SortOrder)
          }
          className={selectClass}
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </div>
  );
}