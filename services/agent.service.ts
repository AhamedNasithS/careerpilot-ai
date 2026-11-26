import type {
    AgentResponse,
    AgentStreamEvent,
} from "@/types/agent-stream";

export type { AgentResponse };

export interface AgentRequest {
    resume: string;
    jobDescription: string;
    goal: string;
}

export async function runCareerAgent(
    payload: AgentRequest,
    signal?: AbortSignal
): Promise<AgentResponse> {
    const response = await fetch("/api/agent", {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
        signal,
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Agent execution failed."
        );
    }

    return result.data;
}

function getDemoHeaders(): Record<string, string> {
    if (
        typeof window === "undefined" ||
        process.env.NODE_ENV === "development"
    ) {
        return {};
    }

    const code =
        sessionStorage.getItem("careerpilot-demo-code") ||
        window.prompt("Enter your CareerPilot demo access code") ||
        "";

    if (code) {
        sessionStorage.setItem(
            "careerpilot-demo-code",
            code
        );
    }

    return {
        "x-demo-access-code": code,
    };
}

export async function streamCareerAgent(
    payload: AgentRequest,
    onEvent: (event: AgentStreamEvent) => void,
    signal?: AbortSignal
): Promise<AgentResponse> {
    const response = await fetch("/api/agent/stream", {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
            ...getDemoHeaders(),
        },

        body: JSON.stringify(payload),

        signal,
    });

    if (response.status === 401) {
        if (typeof window !== "undefined") {
            sessionStorage.removeItem(
                "careerpilot-demo-code"
            );
        }

        throw new Error(
            "Invalid demo access code. Please try again."
        );
    }

    if (!response.ok) {
        const error = await response.json().catch(() => null);

        throw new Error(
            error?.message || "Unable to start AI agent."
        );
    }

    if (!response.body) {
        throw new Error("Streaming is not available.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";
    let finalResult: AgentResponse | null = null;

    function processEvent(message: string) {
        const data = message
            .split("\n")
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trimStart())
            .join("\n");

        if (!data) return;

        const event = JSON.parse(data) as AgentStreamEvent;

        onEvent(event);

        if (event.type === "error") {
            throw new Error(event.message);
        }

        if (event.type === "agent-complete") {
            finalResult = event.data;
        }
    }

    try {
        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            buffer += decoder.decode(value, {
                stream: true,
            });

            const messages = buffer.split("\n\n");

            buffer = messages.pop() || "";

            for (const message of messages) {
                processEvent(message);
            }
        }

        buffer += decoder.decode();

        if (buffer.trim()) {
            processEvent(buffer);
        }
    } finally {
        await reader.cancel().catch(() => { });
        reader.releaseLock();
    }

    if (!finalResult) {
        throw new Error(
            "Agent execution ended without a final result."
        );
    }

    return finalResult;
}
