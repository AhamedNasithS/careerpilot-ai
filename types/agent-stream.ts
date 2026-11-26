import type { ToolName, ToolResult } from "./analysis";

export interface AgentUsage {
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
}

export interface AgentResponse {
  response: string;
  steps: ToolResult[];
  usage?: AgentUsage;
}

export interface ToolExecution {
  toolCallId: string;
  toolName: ToolName;
  status: "running" | "completed" | "failed";
  output?: unknown;
}

export type AgentStreamEvent =
  | {
      type: "agent-start";
    }
  | {
      type: "tool-start";
      toolCallId: string;
      toolName: ToolName;
    }
  | {
      type: "tool-result";
      toolCallId: string;
      toolName: ToolName;
      output: unknown;
    }
  | {
      type: "tool-error";
      toolCallId: string;
      toolName: ToolName;
    }
  | {
      type: "text-delta";
      text: string;
    }
  | {
      type: "agent-complete";
      data: AgentResponse;
    }
  | {
      type: "error";
      message: string;
    };