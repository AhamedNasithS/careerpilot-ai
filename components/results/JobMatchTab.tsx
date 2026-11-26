import {
  CheckCircle2,
  AlertCircle,
  BriefcaseBusiness,
  Target,
  ArrowRight,
} from "lucide-react";

import type { JobMatchResult } from "@/lib/ai/schemas";

import ResultCard from "./ResultCard";
import MatchScore from "./MatchScore";

interface JobMatchTabProps {
  data: JobMatchResult;
}

export default function JobMatchTab({
  data,
}: JobMatchTabProps) {
  return (
    <div className="space-y-5">
      {/* Compatibility Score */}
      <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <ResultCard title="Job Compatibility Score">
          <MatchScore score={data.matchScore} />
        </ResultCard>

        <ResultCard
          title="Candidate Suitability"
          description="AI-generated compatibility assessment"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <Target size={24} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                {data.suitability} Match
              </h3>

              <p className="text-xs text-slate-500">
                Overall candidate evaluation
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {data.summary}
          </p>
        </ResultCard>
      </div>

      {/* Skill Comparison */}
      <div className="grid gap-5 md:grid-cols-2">
        <ResultCard
          title="Matching Skills"
          description={`${data.matchingSkills.length} matching skills identified`}
        >
          <div className="space-y-3">
            {data.matchingSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-emerald-600"
                  />

                  <span className="text-sm font-medium text-emerald-800">
                    {skill}
                  </span>
                </div>

                <span className="text-[10px] font-semibold text-emerald-600">
                  MATCHED
                </span>
              </div>
            ))}

            {!data.matchingSkills.length && (
              <p className="text-sm text-slate-500">
                No matching skills identified.
              </p>
            )}
          </div>
        </ResultCard>

        <ResultCard
          title="Missing Skills"
          description={`${data.missingSkills.length} skill gaps identified`}
        >
          <div className="space-y-3">
            {data.missingSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3 rounded-lg border border-amber-100 bg-amber-50 p-3"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle
                    size={18}
                    className="shrink-0 text-amber-600"
                  />

                  <span className="text-sm font-medium text-amber-800">
                    {skill}
                  </span>
                </div>

                <span className="text-[10px] font-semibold text-amber-600">
                  SKILL GAP
                </span>
              </div>
            ))}

            {!data.missingSkills.length && (
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">
                <CheckCircle2 size={18} />
                No significant skill gaps identified.
              </div>
            )}
          </div>
        </ResultCard>
      </div>

      {/* Experience Compatibility */}
      <ResultCard
        title="Experience Compatibility"
        description="Comparison of candidate experience with job requirements"
      >
        <div className="flex items-start gap-4 rounded-lg bg-slate-50 p-4">
          <div className="shrink-0 rounded-lg bg-indigo-100 p-3 text-indigo-600">
            <BriefcaseBusiness size={22} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Professional Experience Assessment
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {data.experienceCompatibility}
            </p>
          </div>
        </div>
      </ResultCard>

      {/* Recommendations */}
      <ResultCard
        title="Personalized Recommendations"
        description="Actionable steps to improve your job suitability"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {data.recommendations.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
            >
              <div className="shrink-0 rounded-md bg-indigo-50 p-2 text-indigo-600">
                <ArrowRight size={17} />
              </div>

              <div>
                <p className="text-xs font-semibold text-indigo-600">
                  Recommendation {index + 1}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item}
                </p>
              </div>
            </div>
          ))}

          {!data.recommendations.length && (
            <p className="text-sm text-slate-500">
              No additional recommendations available.
            </p>
          )}
        </div>
      </ResultCard>

      <p className="text-center text-xs leading-relaxed text-slate-400">
        Compatibility scores are AI-generated estimates
        based on the submitted resume and job description,
        not official ATS scores or hiring decisions.
      </p>
    </div>
  );
}