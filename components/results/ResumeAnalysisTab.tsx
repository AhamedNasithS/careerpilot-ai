import {
  UserRound,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

import type { ResumeAnalysisResult } from "@/lib/ai/schemas";

import ResultCard from "./ResultCard";

interface ResumeAnalysisTabProps {
  data: ResumeAnalysisResult;
}

export default function ResumeAnalysisTab({
  data,
}: ResumeAnalysisTabProps) {
  return (
    <div className="space-y-5">
      {/* Professional Summary */}
      <ResultCard title="Professional Summary">
        <div className="flex items-start gap-4">
          <div className="shrink-0 rounded-lg bg-indigo-50 p-3 text-indigo-600">
            <UserRound size={24} />
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            {data.summary}
          </p>
        </div>
      </ResultCard>

      {/* Technical Skills */}
      <ResultCard
        title="Technical Skills"
        description="Categorized skills extracted from your resume"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {data.skills.map((group, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-3 flex items-center gap-2">
                <Code2
                  size={17}
                  className="text-indigo-600"
                />

                <h3 className="text-sm font-semibold text-slate-800">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="rounded-md border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {!data.skills.length && (
            <p className="text-sm text-slate-500">
              No technical skills identified.
            </p>
          )}
        </div>
      </ResultCard>

      {/* Work Experience */}
      <ResultCard
        title="Professional Experience"
        description="Employment history and responsibilities"
      >
        <div className="space-y-5">
          {data.experience.map((experience, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-lg border border-slate-200 p-4"
            >
              <div className="shrink-0 rounded-lg bg-indigo-50 p-3 text-indigo-600">
                <BriefcaseBusiness size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {experience.company}
                    </p>
                  </div>

                  <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                    {experience.duration}
                  </span>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-slate-600">
                  {experience.responsibilities.map(
                    (responsibility, responsibilityIndex) => (
                      <li key={responsibilityIndex}>
                        {responsibility}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          ))}

          {!data.experience.length && (
            <p className="text-sm text-slate-500">
              No employment history identified.
            </p>
          )}
        </div>
      </ResultCard>

      {/* Education */}
      <ResultCard title="Education & Qualifications">
        <div className="space-y-3">
          {data.education.map((education, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-lg bg-slate-50 p-4"
            >
              <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600">
                <GraduationCap size={20} />
              </div>

              <p className="text-sm font-medium text-slate-700">
                {education}
              </p>
            </div>
          ))}

          {!data.education.length && (
            <p className="text-sm text-slate-500">
              No education information provided.
            </p>
          )}
        </div>
      </ResultCard>

      {/* Strengths and Improvements */}
      <div className="grid gap-5 md:grid-cols-2">
        <ResultCard
          title="Professional Strengths"
          description="Positive findings from your resume"
        >
          <div className="space-y-3">
            {data.strengths.map((strength, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg bg-emerald-50 p-3"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <p className="text-sm leading-relaxed text-emerald-800">
                  {strength}
                </p>
              </div>
            ))}

            {!data.strengths.length && (
              <p className="text-sm text-slate-500">
                No specific strengths identified.
              </p>
            )}
          </div>
        </ResultCard>

        <ResultCard
          title="Improvement Suggestions"
          description="Actionable recommendations for your resume"
        >
          <div className="space-y-3">
            {data.improvements.map((improvement, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg bg-amber-50 p-3"
              >
                <TrendingUp
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-600"
                />

                <p className="text-sm leading-relaxed text-amber-800">
                  {improvement}
                </p>
              </div>
            ))}

            {!data.improvements.length && (
              <p className="text-sm text-slate-500">
                No specific improvements suggested.
              </p>
            )}
          </div>
        </ResultCard>
      </div>
    </div>
  );
}