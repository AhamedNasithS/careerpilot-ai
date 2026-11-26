import { NextResponse } from "next/server";
import { z } from "zod";

import { careerAgent } from "@/lib/ai/agent";
import { validateAgentAccess } from "@/lib/ai/access";

import type {
    AgentStreamEvent,
} from "@/types/agent-stream";

import type {
    ToolResult,
    ToolName,
} from "@/types/analysis";

export const maxDuration = 120;

const requestSchema = z.object({
    resume: z.string().trim().min(10).max(20000),

    jobDescription: z
        .string()
        .trim()
        .max(20000)
        .default(""),

    goal: z.string().trim().min(5).max(1000),
});

export async function POST(request: Request) {
    let body: unknown;

    const accessError = validateAgentAccess(request);

    if (accessError) {
        return accessError;
    }

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid JSON body.",
            },
            { status: 400 }
        );
    }

    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid request data.",
                errors: parsed.error.flatten(),
            },
            { status: 400 }
        );
    }

    const encoder = new TextEncoder();

    const stream = new ReadableStream<Uint8Array>({
        async start(controller) {
            function send(event: AgentStreamEvent) {
                if (request.signal.aborted) return;

                controller.enqueue(
                    encoder.encode(
                        `data: ${JSON.stringify(event)}\n\n`
                    )
                );
            }

            const steps: ToolResult[] = [];

            try {
                send({ type: "agent-start" });

                const result = await careerAgent.stream({
                    prompt: JSON.stringify(parsed.data),
                    abortSignal: request.signal,
                });

                for await (const part of result.fullStream) {
                    switch (part.type) {
                        case "tool-call": {
                            send({
                                type: "tool-start",
                                toolCallId: part.toolCallId,
                                toolName: part.toolName as ToolName,
                            });

                            break;
                        }

                        case "tool-result": {
                            const toolResult: ToolResult = {
                                toolCallId: part.toolCallId,
                                toolName: part.toolName as ToolName,
                                output: part.output,
                            };

                            if (part.preliminary) break;

                            steps.push(toolResult);

                            send({
                                type: "tool-result",
                                ...toolResult,
                            });

                            break;
                        }

                        case "tool-error": {
                            send({
                                type: "tool-error",
                                toolCallId: part.toolCallId,
                                toolName: part.toolName as ToolName,
                            });

                            break;
                        }

                        case "text-delta": {
                            send({
                                type: "text-delta",
                                text: part.text,
                            });

                            break;
                        }

                        case "error": {
                            throw part.error;
                        }

                        case "abort": {
                            throw new Error("Agent execution aborted.");
                        }
                    }
                }

                const response = await result.text;
                const usage = await result.totalUsage;
                const finishReason = await result.finishReason;

                if (finishReason !== "stop") {
                    throw new Error(
                        `Agent stopped before completing: ${finishReason}`
                    );
                }

                send({
                    type: "agent-complete",
                    data: {
                        response,
                        steps,
                        usage,
                    },
                });
            } catch (error) {
                console.error(
                    "Agent streaming failed:",
                    error instanceof Error
                        ? error.message
                        : "Unknown error"
                );

                if (!request.signal.aborted) {
                    send({
                        type: "error",
                        message: "AI agent execution failed. Please try again.",
                    });
                }
            } finally {
                try {
                    controller.close();
                } catch {
                    // Stream may already be closed.
                }
            }
        },
    });

    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
        },
    });
}