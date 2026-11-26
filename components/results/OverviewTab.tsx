import ReactMarkdown from "react-markdown";

import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import type { Analysis } from "@/types/analysis";
import { jobMatchSchema } from "@/lib/ai/schemas";

import ResultCard from "./ResultCard";
import MatchScore from "./MatchScore";

interface OverviewTabProps {
  analysis: Analysis;
}

export default function OverviewTab({
  analysis,
}: OverviewTabProps) {
  const matchResult = jobMatchSchema.safeParse(
    analysis.steps.find(
      (step) => step.toolName === "matchJob"
    )?.output
  );

  const match = matchResult.success
    ? matchResult.data
    : null;

  return (
    <div className="space-y-5">
      {match && (
        <>
          {/* Compatibility Score and Summary */}
          <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
            <ResultCard title="Compatibility Score">
              <MatchScore score={match.matchScore} />
            </ResultCard>

            <ResultCard
              title="Executive Summary"
              description="AI-generated candidate evaluation"
            >
              <span className="inline-flex rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                {match.suitability} Match
              </span>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {match.summary}
              </p>

              <div className="mt-5 rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-800">
                  Experience Compatibility
                </p>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {match.experienceCompatibility}
                </p>
              </div>
            </ResultCard>
          </div>

          {/* Matching Skills and Skill Gaps */}
          <div className="grid gap-5 md:grid-cols-2">
            <ResultCard
              title="Key Strengths"
              description={`${match.matchingSkills.length} matching skills`}
            >
              <div className="space-y-3">
                {match.matchingSkills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg bg-emerald-50 p-3"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-emerald-600"
                    />

                    <span className="text-sm font-medium text-emerald-800">
                      {skill}
                    </span>
                  </div>
                ))}

                {!match.matchingSkills.length && (
                  <p className="text-sm text-slate-500">
                    No matching skills identified.
                  </p>
                )}
              </div>
            </ResultCard>

            <ResultCard
              title="Critical Skill Gaps"
              description={`${match.missingSkills.length} identified gaps`}
            >
              <div className="space-y-3">
                {match.missingSkills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg bg-amber-50 p-3"
                  >
                    <AlertCircle
                      size={17}
                      className="shrink-0 text-amber-600"
                    />

                    <span className="text-sm font-medium text-amber-800">
                      {skill}
                    </span>
                  </div>
                ))}

                {!match.missingSkills.length && (
                  <p className="text-sm text-emerald-600">
                    No significant skill gaps identified.
                  </p>
                )}
              </div>
            </ResultCard>
          </div>

          {/* Recommended Actions */}
          <ResultCard
            title="Recommended Next Actions"
            description="Personalized career improvement suggestions"
          >
            <div className="grid gap-3 md:grid-cols-2">
              {match.recommendations.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="rounded-md bg-indigo-100 p-2 text-indigo-600">
                    <ArrowRight size={16} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold text-indigo-600">
                      Action {index + 1}
                    </p>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ResultCard>
        </>
      )}

      {/* Final AI Report */}
      <ResultCard
        title="AI Agent Final Report"
        description="Consolidated results from the agent execution"
      >
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-indigo-50 p-3">
          <Sparkles
            size={17}
            className="text-indigo-600"
          />

          <span className="text-xs font-medium text-indigo-700">
            Generated by CareerPilot AI
          </span>
        </div>

        <div
          className="
            space-y-3 text-sm leading-relaxed text-slate-600
            [&_h1]:my-4 [&_h1]:text-xl [&_h1]:font-bold
            [&_h2]:my-3 [&_h2]:text-lg [&_h2]:font-semibold
            [&_h3]:my-2 [&_h3]:font-semibold
            [&_strong]:font-semibold [&_strong]:text-slate-900
            [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5
            [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5
            [&_p]:mb-3
          "
        >
          <ReactMarkdown>
            {analysis.response || "No final report available."}
          </ReactMarkdown>
        </div>
      </ResultCard>
    </div>
  );
}