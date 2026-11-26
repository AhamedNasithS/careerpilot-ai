import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";

export function validateAgentAccess(
  request: Request
): NextResponse | null {
  const expected = process.env.DEMO_ACCESS_CODE;
  

  if (!expected) {
    if (process.env.NODE_ENV === "development") {
  return null;
}
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          success: false,
          message: "Agent access is not configured.",
        },
        { status: 503 }
      );
    }

    return null;
  }

  const provided =
    request.headers.get("x-demo-access-code") || "";

  const expectedBuffer = Buffer.from(expected);
  const providedBuffer = Buffer.from(provided);

  const authorized =
    expectedBuffer.length === providedBuffer.length &&
    timingSafeEqual(expectedBuffer, providedBuffer);

  if (!authorized) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid or missing demo access code.",
      },
      { status: 401 }
    );
  }

  return null;
}