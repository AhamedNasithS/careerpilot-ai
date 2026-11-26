"use client";

import {
  Bot,
  Circle,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

import { TOOL_LABELS } from "@/constants/agent";
import type { ToolExecution } from "@/types/agent-stream";

export type ExecutionStatus =
  | "idle"
  | "running"
  | "completed"
  | "failed";

interface AgentExecutionTimelineProps {
  status: ExecutionStatus;
  executions: ToolExecution[];
  duration: number;
  liveResponse: string;
  error?: string;
  onViewResults: () => void;
}

export default function AgentExecutionTimeline({
  status,
  executions,
  duration,
  liveResponse,
  error,
  onViewResults,
}: AgentExecutionTimelineProps) {
  const completedCount = executions.filter(
    (item) => item.status === "completed"
  ).length;

  return (
    <section className="sticky top-24 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
          <Bot size={22} />
        </div>

        <div className="flex-1">
          <h2 className="text-sm font-semibold text-slate-900">
            Execution Trace
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Real-time AI agent activity
          </p>
        </div>

        {status === "running" && (
          <span className="flex items-center gap-1.5 text-xs font-medium text-indigo-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600" />
            Live
          </span>
        )}
      </div>

      <div className="my-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">
            Tools Completed
          </p>

          <p className="mt-1 text-xl font-bold text-slate-900">
            {completedCount}
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">
            Duration
          </p>

          <p className="mt-1 text-xl font-bold text-slate-900">
            {duration}s
          </p>
        </div>
      </div>

      <div
        aria-live="polite"
        className="space-y-5 border-l-2 border-slate-100 pl-4"
      >
        <div className="flex items-start gap-3">
          {status === "idle" ? (
            <Circle size={18} className="text-slate-300" />
          ) : (
            <CheckCircle2
              size={18}
              className="text-emerald-600"
            />
          )}

          <div>
            <p className="text-xs font-semibold text-slate-800">
              Initialize Agent
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Receive candidate data and objective.
            </p>
          </div>
        </div>

        {executions.map((execution) => (
          <div
            key={execution.toolCallId}
            className="flex items-start gap-3"
          >
            {execution.status === "running" ? (
              <LoaderCircle
                size={18}
                className="shrink-0 animate-spin text-indigo-600"
              />
            ) : execution.status === "completed" ? (
              <CheckCircle2
                size={18}
                className="shrink-0 text-emerald-600"
              />
            ) : (
              <AlertCircle
                size={18}
                className="shrink-0 text-red-600"
              />
            )}

            <div>
              <p className="text-xs font-semibold text-slate-800">
                {TOOL_LABELS[execution.toolName]}
              </p>

              <code className="mt-1 block text-xs text-slate-500">
                {execution.toolName}()
              </code>

              <p
                className={`mt-2 text-xs capitalize ${
                  execution.status === "completed"
                    ? "text-emerald-600"
                    : execution.status === "failed"
                      ? "text-red-600"
                      : "text-indigo-600"
                }`}
              >
                {execution.status === "running"
                  ? "Executing tool..."
                  : execution.status}
              </p>
            </div>
          </div>
        ))}

        {status === "running" && (
          <div className="flex items-start gap-3">
            <LoaderCircle
              size={18}
              className="animate-spin text-indigo-600"
            />

            <div>
              <p className="text-xs font-semibold text-indigo-600">
                Agent Processing
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Evaluating results and determining the next action.
              </p>
            </div>
          </div>
        )}

        {status === "completed" && (
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={18}
              className="text-emerald-600"
            />

            <div>
              <p className="text-xs font-semibold text-slate-800">
                Analysis Completed
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Your final report is ready.
              </p>
            </div>
          </div>
        )}

        {status === "failed" && (
          <div className="flex items-start gap-3">
            <AlertCircle
              size={18}
              className="shrink-0 text-red-600"
            />

            <div>
              <p className="text-xs font-semibold text-red-600">
                Execution Failed
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {error}
              </p>
            </div>
          </div>
        )}

        {status === "idle" && (
          <p className="text-xs text-slate-400">
            Waiting for agent execution...
          </p>
        )}
      </div>

      {liveResponse && status === "running" && (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="mb-2 text-xs font-semibold text-indigo-600">
            Live Agent Response
          </p>

          <div className="max-h-48 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-600">
            {liveResponse}
          </div>
        </div>
      )}

      {status === "completed" && (
        <button
          onClick={onViewResults}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          View Analysis Results
          <ArrowRight size={15} />
        </button>
      )}
    </section>
  );
}