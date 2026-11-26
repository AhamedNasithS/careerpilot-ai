
import { CheckCircle2, Circle } from "lucide-react";

import { AGENT_GOALS } from "@/constants/agent";
import type { AgentGoal } from "@/types/analysis";

interface AgentGoalSelectorProps {
  value: AgentGoal;
  onChange: (value: AgentGoal) => void;
  customGoal: string;
  onCustomGoalChange: (value: string) => void;
  disabled?: boolean;
}

export default function AgentGoalSelector({
  value,
  onChange,
  customGoal,
  onCustomGoalChange,
  disabled,
}: AgentGoalSelectorProps) {
  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">
          03. Agent Objective
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Define the goal for autonomous execution.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {AGENT_GOALS.map((goal) => {
          const selected = value === goal.value;

          return (
            <button
              type="button"
              key={goal.value}
              disabled={disabled}
              aria-pressed={selected}
              onClick={() => onChange(goal.value)}
              className={`rounded-lg border p-3 text-left transition ${
                selected
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-slate-200 hover:border-indigo-300"
              }`}
            >
              <div className="flex items-start gap-2">
                {selected ? (
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-indigo-600"
                  />
                ) : (
                  <Circle
                    size={16}
                    className="shrink-0 text-slate-300"
                  />
                )}

                <span className="text-xs font-semibold text-slate-900">
                  {goal.label}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {goal.description}
              </p>
            </button>
          );
        })}
      </div>

      {value === "custom" && (
        <textarea
          value={customGoal}
          disabled={disabled}
          maxLength={1000}
          onChange={(event) =>
            onCustomGoalChange(event.target.value)
          }
          placeholder="Example: Analyze my job compatibility. If the score is above 75%, generate a cover letter."
          className="min-h-[120px] w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
        />
      )}
    </section>
  );
}