"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Plus, ChevronRight } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/agent": "AI Agent",
  "/results": "Analysis Results",
  "/history": "Analysis History",
};

interface AppHeaderProps {
  onMenuClick: () => void;
}

export default function AppHeader({
  onMenuClick,
}: AppHeaderProps) {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Workspace";

  return (
    <header
      className="sticky top-0 z-30 flex h-16 items-center
      justify-between border-b border-slate-200
      bg-white px-4 sm:px-6"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="text-slate-600 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-slate-400 sm:block">
            Workspace
          </span>

          <ChevronRight
            size={14}
            className="hidden text-slate-400 sm:block"
          />

          <span className="font-semibold text-slate-900">
            {title}
          </span>
        </div>
      </div>

      <Link
        href="/agent"
        className="flex items-center gap-2 rounded-md
        bg-indigo-600 px-4 py-2 text-xs font-medium
        text-white transition-colors hover:bg-indigo-700"
      >
        <Plus size={15} />
        New Analysis
      </Link>
    </header>
  );
}