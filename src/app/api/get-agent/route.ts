import { NextRequest, NextResponse } from "next/server";

interface GetAgentRequest {
  agent_id: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GetAgentRequest = await request.json();

    // Validate required fields
    if (!body.agent_id || typeof body.agent_id !== "string") {
      return NextResponse.json(
        { error: "Agent ID is required and must be a string" },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Make API call to backend endpoint
    const response = await fetch(`${backendUrl}/get-agent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        agent_id: body.agent_id,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.error || "Failed to get agent" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error getting agent:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
