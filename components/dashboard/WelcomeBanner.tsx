import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Bot,
} from "lucide-react";

export default function WelcomeBanner() {
  return (
    <section className="relative overflow-hidden rounded-xl border border-indigo-100 bg-indigo-50 p-6 sm:p-8">
      <div className="relative z-10 max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-700">
          <Sparkles size={14} />
          AI-POWERED CAREER AUTOMATION
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Your autonomous career agent is ready.
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
          Analyze your resume, evaluate job opportunities,
          discover skill gaps and prepare for your next
          interview with intelligent AI automation.
        </p>

        <Link
          href="/agent"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Start New Analysis
          <ArrowRight size={16} />
        </Link>
      </div>

      <Bot
        size={180}
        strokeWidth={0.8}
        className="absolute -bottom-8 -right-4 hidden rotate-[-12deg] text-indigo-200 xl:block"
      />
    </section>
  );
}