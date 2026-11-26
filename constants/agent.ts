import type {
  AgentGoal,
  ToolName,
} from "@/types/analysis";

export const AGENT_GOALS: {
  value: AgentGoal;
  label: string;
  description: string;
  prompt: string;
}[] = [
  {
    value: "complete",
    label: "Complete Career Analysis",
    description: "Execute a comprehensive career assessment.",
    prompt: "Perform a complete career analysis using all four tools.",
  },
  {
    value: "resume",
    label: "Resume Analysis",
    description: "Evaluate skills, experience and resume quality.",
    prompt: "Analyze my resume and suggest improvements.",
  },
  {
    value: "match",
    label: "Job Compatibility",
    description: "Evaluate suitability for the target role.",
    prompt: "Evaluate my job compatibility and identify skill gaps.",
  },
  {
    value: "cover-letter",
    label: "Generate Cover Letter",
    description: "Create a personalized job application letter.",
    prompt: "Generate a personalized professional cover letter.",
  },
  {
    value: "interview",
    label: "Interview Preparation",
    description: "Generate relevant interview questions.",
    prompt: "Prepare technical and behavioral interview questions.",
  },
  {
    value: "custom",
    label: "Custom Instructions",
    description: "Let the agent determine the execution plan.",
    prompt: "",
  },
];

export const TOOL_LABELS: Record<ToolName, string> = {
  analyzeResume: "Resume Analysis",
  matchJob: "Job Compatibility",
  generateCoverLetter: "Cover Letter Generation",
  prepareInterview: "Interview Preparation",
};

export const GOAL_LABELS: Record<AgentGoal, string> = {
  complete: "Complete Analysis",
  resume: "Resume Analysis",
  match: "Job Match",
  "cover-letter": "Cover Letter",
  interview: "Interview Preparation",
  custom: "Custom Analysis",
};