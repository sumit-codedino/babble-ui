import { NextRequest, NextResponse } from "next/server";

interface ListAgentsRequest {
  user_id: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ListAgentsRequest = await request.json();

    // Validate required fields
    if (!body.user_id || typeof body.user_id !== "string") {
      return NextResponse.json(
        { error: "User ID is required and must be a string" },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Make API call to backend endpoint
    const response = await fetch(`${backendUrl}/list-agents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: body.user_id,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.error || "Failed to list agents" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error listing agents:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
