import { NextResponse } from "next/server";
import { z } from "zod";

import { careerAgent } from "@/lib/ai/agent";

export const maxDuration = 60;

const requestSchema = z.object({
  resume: z.string().trim().min(10).max(20000),

  jobDescription: z
    .string()
    .trim()
    .max(20000)
    .default(""),

  goal: z
    .string()
    .trim()
    .min(5)
    .max(1000)
    .default("Perform a complete career analysis"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request data",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { resume, jobDescription, goal } = parsed.data;

    const result = await careerAgent.generate({
      prompt: JSON.stringify({
        goal,
        resume,
        jobDescription,
      }),
    });

    const steps = result.steps.flatMap((step) =>
      step.toolResults.map((tool) => ({
        toolName: tool.toolName,
        toolCallId: tool.toolCallId,
        output: tool.output,
      }))
    );

    return NextResponse.json({
      success: true,
      data: {
        response: result.text,
        steps,
        usage: result.totalUsage,
      },
    });
  } catch (error) {
    console.error("Agent execution failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "AI agent execution failed",
      },
      { status: 500 }
    );
  }
}