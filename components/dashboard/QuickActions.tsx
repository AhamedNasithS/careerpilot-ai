import Link from "next/link";

import {
  FileSearch,
  Target,
  Mail,
  MessageSquareText,
  ArrowRight,
} from "lucide-react";

const actions = [
  {
    title: "Analyze Resume",
    description:
      "Identify your strengths, technical skills and areas for improvement.",
    icon: FileSearch,
    goal: "resume",
    button: "Analyze Resume",
  },
  {
    title: "Evaluate Job Match",
    description:
      "Compare your professional experience against job requirements.",
    icon: Target,
    goal: "match",
    button: "Check Match",
  },
  {
    title: "Generate Cover Letter",
    description:
      "Create a personalized cover letter based on your experience.",
    icon: Mail,
    goal: "cover-letter",
    button: "Generate Letter",
  },
  {
    title: "Prepare for Interview",
    description:
      "Practice relevant technical and scenario-based interview questions.",
    icon: MessageSquareText,
    goal: "interview",
    button: "Start Preparation",
  },
];

export default function QuickActions() {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Agent Capabilities
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Select a task and let the AI agent handle it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <div
              key={action.goal}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-sm"
            >
              <div className="mb-4 w-fit rounded-lg bg-indigo-50 p-3 text-indigo-600">
                <Icon size={22} />
              </div>

              <h3 className="text-sm font-semibold text-slate-900">
                {action.title}
              </h3>

              <p className="mb-5 mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                {action.description}
              </p>

              <Link
                href={`/agent?goal=${action.goal}`}
                className="flex items-center justify-between gap-2 rounded-md bg-slate-50 px-3 py-2.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50"
              >
                {action.button}
                <ArrowRight size={14} />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}