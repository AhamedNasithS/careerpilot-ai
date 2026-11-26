"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BrainCircuit,
  LayoutDashboard,
  Bot,
  ChartNoAxesCombined,
  History,
  X,
} from "lucide-react";

const navigation = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "AI Agent",
    href: "/agent",
    icon: Bot,
  },
  {
    title: "Analysis Results",
    href: "/results",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Analysis History",
    href: "/history",
    icon: History,
  },
];

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppSidebar({
  isOpen,
  onClose,
}: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-60
      flex-col border-r border-slate-200 bg-white
      transition-transform duration-300
      lg:translate-x-0
      ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 px-5">
        <div className="rounded-lg bg-indigo-600 p-2 text-white">
          <BrainCircuit size={22} />
        </div>

        <div>
          <h1 className="text-sm font-bold text-slate-900">
            CareerPilot AI
          </h1>
          <p className="text-[10px] text-slate-500">
            Intelligent Career Agent
          </p>
        </div>

        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="ml-auto lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        <p className="mb-3 px-3 text-xs font-medium text-slate-400">
          WORKSPACE
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-md
                px-3 py-2.5 text-sm font-medium transition-colors
                ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
            >
              <Icon size={18} />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* Agent information */}
      <div className="m-3 rounded-lg border border-indigo-100 bg-indigo-50 p-3">
        <div className="mb-2 flex items-center gap-2">
          <Bot size={16} className="text-indigo-600" />
          <p className="text-xs font-semibold text-indigo-900">
            CareerPilot Agent
          </p>
        </div>

        <p className="text-xs leading-relaxed text-slate-500">
          Intelligent career analysis powered by AI.
        </p>
      </div>

      <div className="border-t px-5 py-4 text-xs text-slate-400">
        CareerPilot AI · V1.0
      </div>
    </aside>
  );
}