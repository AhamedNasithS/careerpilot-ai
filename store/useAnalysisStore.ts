import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Analysis } from "@/types/analysis";

interface AnalysisStore {
  analyses: Analysis[];
  currentAnalysis: Analysis | null;

  addAnalysis: (analysis: Analysis) => void;
  setCurrentAnalysis: (analysis: Analysis | null) => void;
  deleteAnalysis: (id: string) => void;
  clearHistory: () => void;
}

export const useAnalysisStore = create<AnalysisStore>()(
  persist(
    (set) => ({
      analyses: [],
      currentAnalysis: null,

      addAnalysis: (analysis) =>
        set((state) => ({
          analyses: [
            analysis,
            ...state.analyses.filter(
              (item) => item.id !== analysis.id
            ),
          ],
          currentAnalysis: analysis,
        })),

      setCurrentAnalysis: (analysis) =>
        set({ currentAnalysis: analysis }),

      deleteAnalysis: (id) =>
        set((state) => ({
          analyses: state.analyses.filter(
            (item) => item.id !== id
          ),
          currentAnalysis:
            state.currentAnalysis?.id === id
              ? null
              : state.currentAnalysis,
        })),

      clearHistory: () =>
        set({
          analyses: [],
          currentAnalysis: null,
        }),
    }),
    {
      name: "careerpilot-analysis-storage",
      skipHydration: true,
    }
  )
);