import { Suspense } from "react";
import AgentWorkspace from "@/components/agent/AgentWorkspace";

export default function AgentPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
          Loading agent workspace...
        </div>
      }
    >
      <AgentWorkspace />
    </Suspense>
  );
}