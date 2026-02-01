import { NextRequest, NextResponse } from "next/server";

interface ValidateSessionRequest {
  session_id: string;
  userId: string;
  userType: "admin" | "participant" | "listener";
}

export async function POST(request: NextRequest) {
  try {
    const body: ValidateSessionRequest = await request.json();

    // Validate required fields
    if (!body.session_id || typeof body.session_id !== "string") {
      return NextResponse.json(
        { error: "session_id is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.userId || typeof body.userId !== "string") {
      return NextResponse.json(
        { error: "userId is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.userType || typeof body.userType !== "string") {
      return NextResponse.json(
        { error: "userType is required and must be a string" },
        { status: 400 }
      );
    }

    if (!["admin", "participant", "listener"].includes(body.userType)) {
      return NextResponse.json(
        { error: "userType must be 'admin', 'participant', or 'listener'" },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Make API call to AWS endpoint
    const response = await fetch(`${backendUrl}/validate-session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session_id: body.session_id,
        userId: body.userId,
        userType: body.userType,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.error || "Failed to validate session" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error validating session:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
