export type AgentGoal =
  | "complete"
  | "resume"
  | "match"
  | "cover-letter"
  | "interview"
  | "custom";

export type ToolName =
  | "analyzeResume"
  | "matchJob"
  | "generateCoverLetter"
  | "prepareInterview";

export interface ToolResult {
  toolName: ToolName;
  toolCallId: string;
  output: unknown;
}

export interface Analysis {
  id: string;
  jobTitle: string;
  company?: string;
  goal: AgentGoal;
  matchScore?: number;
  status: "completed" | "failed";
  createdAt: string;
  response: string;
  steps: ToolResult[];
  duration?: number;
}