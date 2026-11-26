"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Sparkles,
  Play,
  LoaderCircle,
  AlertCircle,
  Square,
} from "lucide-react";

import ResumeInput from "./ResumeInput";
import JobDescriptionInput from "./JobDescriptionInput";
import AgentGoalSelector from "./AgentGoalSelector";

import AgentExecutionTimeline, {
  type ExecutionStatus,
} from "./AgentExecutionTimeline";

import { AGENT_GOALS } from "@/constants/agent";
import { streamCareerAgent } from "@/services/agent.service";
import { useAnalysisStore } from "@/store/useAnalysisStore";
import { jobMatchSchema } from "@/lib/ai/schemas";

import type {
  AgentGoal,
  Analysis,
} from "@/types/analysis";

import type {
  AgentStreamEvent,
  ToolExecution,
} from "@/types/agent-stream";

export default function AgentWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const abortRef = useRef<AbortController | null>(null);

  const initialGoal =
    AGENT_GOALS.find(
      (item) => item.value === searchParams.get("goal")
    )?.value || "complete";

  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [goal, setGoal] = useState<AgentGoal>(initialGoal);
  const [customGoal, setCustomGoal] = useState("");

  const [status, setStatus] =
    useState<ExecutionStatus>("idle");

  const [executions, setExecutions] =
    useState<ToolExecution[]>([]);

  const [liveResponse, setLiveResponse] = useState("");
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const addAnalysis = useAnalysisStore(
    (state) => state.addAnalysis
  );

  const running = status === "running";

  const jobRequired =
    goal !== "resume" && goal !== "custom";

  useEffect(() => {
    setGoal(initialGoal);
  }, [initialGoal]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    if (!running) return;

    const startTime = Date.now();

    const interval = window.setInterval(() => {
      setDuration(
        Math.floor((Date.now() - startTime) / 1000)
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, [running]);

  function handleStreamEvent(event: AgentStreamEvent) {
    switch (event.type) {
      case "tool-start": {
        setExecutions((previous) => [
          ...previous.filter(
            (item) =>
              item.toolCallId !== event.toolCallId
          ),

          {
            toolCallId: event.toolCallId,
            toolName: event.toolName,
            status: "running",
          },
        ]);

        break;
      }

      case "tool-result": {
        setExecutions((previous) =>
          previous.map((item) =>
            item.toolCallId === event.toolCallId
              ? {
                  ...item,
                  status: "completed",
                  output: event.output,
                }
              : item
          )
        );

        break;
      }

      case "tool-error": {
        setExecutions((previous) =>
          previous.map((item) =>
            item.toolCallId === event.toolCallId
              ? {
                  ...item,
                  status: "failed",
                }
              : item
          )
        );

        break;
      }

      case "text-delta": {
        setLiveResponse(
          (previous) => previous + event.text
        );

        break;
      }

      case "error": {
        setError(event.message);
        break;
      }
    }
  }

  async function handleRunAgent() {
    if (running || abortRef.current) return;

    setError("");

    if (resume.trim().length < 10) {
      setError("Please provide valid resume content.");
      return;
    }

    if (
      jobRequired &&
      jobDescription.trim().length < 10
    ) {
      setError("Please provide a valid job description.");
      return;
    }

    if (
      goal === "custom" &&
      customGoal.trim().length < 5
    ) {
      setError("Please provide your custom instructions.");
      return;
    }

    const selectedGoal =
      goal === "custom"
        ? customGoal.trim()
        : AGENT_GOALS.find(
            (item) => item.value === goal
          )?.prompt || "";

    const controller = new AbortController();
    abortRef.current = controller;

    const startTime = Date.now();
    const analysisId = crypto.randomUUID();

    setStatus("running");
    setExecutions([]);
    setLiveResponse("");
    setDuration(0);

    try {
      const result = await streamCareerAgent(
        {
          resume: resume.trim(),
          jobDescription: jobDescription.trim(),
          goal: selectedGoal,
        },

        handleStreamEvent,

        controller.signal
      );

      const executionDuration = Math.round(
        (Date.now() - startTime) / 1000
      );

      const matchResult = jobMatchSchema.safeParse(
        result.steps.find(
          (step) => step.toolName === "matchJob"
        )?.output
      );

      const analysis: Analysis = {
        id: analysisId,
        jobTitle: jobTitle.trim() || "Untitled Analysis",
        goal,

        matchScore: matchResult.success
          ? matchResult.data.matchScore
          : undefined,

        status: "completed",
        createdAt: new Date().toISOString(),
        response: result.response,
        steps: result.steps,
        duration: executionDuration,
      };

      addAnalysis(analysis);

      setDuration(executionDuration);
      setStatus("completed");
    } catch (error) {
      const cancelled = controller.signal.aborted;

      const message = cancelled
        ? "Agent execution cancelled."
        : error instanceof Error
          ? error.message
          : "Agent execution failed.";

      const executionDuration = Math.round(
        (Date.now() - startTime) / 1000
      );

      setDuration(executionDuration);
      setError(message);
      setStatus("failed");

      setExecutions((previous) =>
        previous.map((item) =>
          item.status === "running"
            ? { ...item, status: "failed" }
            : item
        )
      );

      if (!cancelled) {
        addAnalysis({
          id: analysisId,
          jobTitle: jobTitle.trim() || "Untitled Analysis",
          goal,
          status: "failed",
          createdAt: new Date().toISOString(),
          response: message,
          steps: [],
          duration: executionDuration,
        });
      }
    } finally {
      abortRef.current = null;
    }
  }

  function handleCancel() {
    abortRef.current?.abort();
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles
              size={20}
              className="text-indigo-600"
            />

            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Autonomous Agent Workspace
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Configure your objective and monitor real-time
            AI agent execution.
          </p>
        </div>

        <span className="hidden rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600 sm:block">
          Agent Mode
        </span>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <ResumeInput
            value={resume}
            onChange={setResume}
            disabled={running}
          />

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <label
              htmlFor="job-title"
              className="text-sm font-semibold text-slate-900"
            >
              Analysis Name
            </label>

            <input
              id="job-title"
              value={jobTitle}
              maxLength={150}
              disabled={running}
              onChange={(event) =>
                setJobTitle(event.target.value)
              }
              placeholder="e.g. Senior React Developer"
              className="mt-3 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <JobDescriptionInput
            value={jobDescription}
            onChange={setJobDescription}
            disabled={running}
            required={jobRequired}
          />

          <AgentGoalSelector
            value={goal}
            onChange={setGoal}
            customGoal={customGoal}
            onCustomGoalChange={setCustomGoal}
            disabled={running}
          />

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
            >
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              disabled={running}
              onClick={() => void handleRunAgent()}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {running ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                  Agent Executing...
                </>
              ) : (
                <>
                  <Play size={17} />
                  Run AI Agent
                </>
              )}
            </button>

            {running && (
              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <Square size={15} />
                Cancel
              </button>
            )}
          </div>

          <p className="text-center text-xs text-slate-400">
            Resume and job data are processed by the AI
            provider. Avoid submitting sensitive personal
            information.
          </p>
        </div>

        <AgentExecutionTimeline
          status={status}
          executions={executions}
          duration={duration}
          liveResponse={liveResponse}
          error={error}
          onViewResults={() => router.push("/results")}
        />
      </div>
    </div>
  );
}