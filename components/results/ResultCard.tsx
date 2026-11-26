import type { ReactNode } from "react";

interface ResultCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export default function ResultCard({
  title,
  description,
  children,
  className = "",
}: ResultCardProps) {
  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-5 ${className}`}
    >
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}