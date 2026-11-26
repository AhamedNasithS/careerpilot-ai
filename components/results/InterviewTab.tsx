"use client";

import { useState } from "react";

import {
  ChevronDown,
  Code2,
  MessagesSquare,
  Lightbulb,
  BookOpen,
  Copy,
  Check,
} from "lucide-react";

import type { InterviewResult } from "@/lib/ai/schemas";

import ResultCard from "./ResultCard";

const filters = [
  "All",
  "Technical",
  "Scenario",
  "Behavioral",
] as const;

type Filter = (typeof filters)[number];

interface InterviewTabProps {
  data: InterviewResult;
}

const difficultyColors = {
  Easy: "bg-emerald-50 text-emerald-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-700",
};

export default function InterviewTab({
  data,
}: InterviewTabProps) {
  const [filter, setFilter] = useState<Filter>("All");

  const [expanded, setExpanded] = useState<number[]>([]);

  const [copied, setCopied] = useState<number | null>(null);

  const [error, setError] = useState("");

  const questions = data.questions
    .map((question, index) => ({
      ...question,
      originalIndex: index,
    }))
    .filter(
      (question) =>
        filter === "All" || question.category === filter
    );

  const stats = [
    {
      label: "Total Questions",
      value: data.questions.length,
      icon: BookOpen,
    },
    {
      label: "Technical",
      value: data.questions.filter(
        (item) => item.category === "Technical"
      ).length,
      icon: Code2,
    },
    {
      label: "Scenario-Based",
      value: data.questions.filter(
        (item) => item.category === "Scenario"
      ).length,
      icon: Lightbulb,
    },
    {
      label: "Behavioral",
      value: data.questions.filter(
        (item) => item.category === "Behavioral"
      ).length,
      icon: MessagesSquare,
    },
  ];

  function toggleQuestion(index: number) {
    setExpanded((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  function expandAll() {
    setExpanded(
      questions.map((item) => item.originalIndex)
    );
  }

  function collapseAll() {
    setExpanded([]);
  }

  async function handleCopy(
    index: number,
    answer: string
  ) {
    try {
      setError("");

      await navigator.clipboard.writeText(answer);

      setCopied(index);

      window.setTimeout(() => {
        setCopied((current) =>
          current === index ? null : current
        );
      }, 2000);
    } catch {
      setError("Unable to copy the answer.");
    }
  }

  return (
    <div className="space-y-5">
      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-500">
                  {stat.label}
                </p>

                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                  <Icon size={18} />
                </div>
              </div>

              <p className="mt-3 text-3xl font-bold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interview Questions */}
      <ResultCard
        title="Interview Preparation"
        description="Personalized questions based on your resume and target role."
      >
        {/* Filters and Controls */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => {
                  setFilter(item);
                  setExpanded([]);
                }}
                className={`rounded-md px-4 py-2 text-xs font-medium transition ${
                  filter === item
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={expandAll}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Expand All
            </button>

            <button
              type="button"
              onClick={collapseAll}
              className="text-xs font-medium text-slate-500 hover:underline"
            >
              Collapse All
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-md bg-red-50 p-3 text-xs text-red-600"
          >
            {error}
          </p>
        )}

        {/* Questions */}
        <div className="space-y-3">
          {questions.map((item, index) => {
            const isExpanded = expanded.includes(
              item.originalIndex
            );

            return (
              <div
                key={item.originalIndex}
                className={`overflow-hidden rounded-lg border transition ${
                  isExpanded
                    ? "border-indigo-200"
                    : "border-slate-200"
                }`}
              >
                {/* Question Header */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`answer-${item.originalIndex}`}
                  onClick={() =>
                    toggleQuestion(item.originalIndex)
                  }
                  className="flex w-full items-start justify-between gap-4 p-4 text-left transition hover:bg-slate-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-semibold text-indigo-600">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div>
                      <div className="mb-2 flex flex-wrap gap-2">
                        <span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-medium text-indigo-600">
                          {item.category}
                        </span>

                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                            difficultyColors[item.difficulty]
                          }`}
                        >
                          {item.difficulty}
                        </span>
                      </div>

                      <h3 className="text-sm font-semibold leading-relaxed text-slate-800">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`mt-1 shrink-0 text-slate-400 transition-transform ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Expandable Answer */}
                {isExpanded && (
                  <div
                    id={`answer-${item.originalIndex}`}
                    className="border-t border-indigo-100 bg-slate-50 p-5"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Lightbulb
                          size={16}
                          className="text-indigo-600"
                        />

                        <h4 className="text-xs font-semibold text-indigo-600">
                          Suggested Answer
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          void handleCopy(
                            item.originalIndex,
                            item.answer
                          )
                        }
                        className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100"
                      >
                        {copied === item.originalIndex ? (
                          <Check
                            size={14}
                            className="text-emerald-600"
                          />
                        ) : (
                          <Copy size={14} />
                        )}

                        {copied === item.originalIndex
                          ? "Copied"
                          : "Copy"}
                      </button>
                    </div>

                    <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {!questions.length && (
            <div className="rounded-lg bg-slate-50 py-10 text-center">
              <MessagesSquare
                size={28}
                className="mx-auto text-slate-400"
              />

              <p className="mt-3 text-sm text-slate-500">
                No questions available for this category.
              </p>
            </div>
          )}
        </div>
      </ResultCard>

      {/* Preparation Topics */}
      <ResultCard
        title="Recommended Preparation Topics"
        description="Important subjects to review before your interview."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {data.preparationTopics.map((topic, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="shrink-0 rounded-md bg-indigo-100 p-2 text-indigo-600">
                <BookOpen size={17} />
              </div>

              <p className="text-sm font-medium text-slate-700">
                {topic}
              </p>
            </div>
          ))}

          {!data.preparationTopics.length && (
            <p className="text-sm text-slate-500">
              No additional preparation topics available.
            </p>
          )}
        </div>
      </ResultCard>

      <p className="text-center text-xs text-slate-400">
        AI-generated answers are suggested learning
        resources. Review and verify them before your
        interview.
      </p>
    </div>
  );
}