import { NextRequest, NextResponse } from "next/server";

interface UpdateAgentRequest {
  user_id: string;
  agent_id: string;
  agent_name: string;
  agent_voice_id: string;
  agent_prompt: string;
  agent_welcome_message: string;
  agent_description: string;
  agent_welcome_message_enabled: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const body: UpdateAgentRequest = await request.json();

    // Validate required fields
    if (!body.agent_id || typeof body.agent_id !== "string") {
      return NextResponse.json(
        { error: "Agent ID is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.agent_name || typeof body.agent_name !== "string") {
      return NextResponse.json(
        { error: "Agent name is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.agent_voice_id || typeof body.agent_voice_id !== "string") {
      return NextResponse.json(
        { error: "Agent voice is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.agent_prompt || typeof body.agent_prompt !== "string") {
      return NextResponse.json(
        { error: "Agent prompt is required and must be a string" },
        { status: 400 }
      );
    }

    if (body.agent_welcome_message_enabled && (!body.agent_welcome_message || typeof body.agent_welcome_message !== "string")) {
      return NextResponse.json(
        { error: "Welcome message is required and must be a string" },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Make API call to backend endpoint
    const response = await fetch(`${backendUrl}/update-agent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: body.user_id,
        agent_id: body.agent_id,
        agent_name: body.agent_name,
        agent_voice_id: body.agent_voice_id,
        agent_prompt: body.agent_prompt,
        agent_welcome_message: body.agent_welcome_message_enabled ? body.agent_welcome_message : "",
        agent_welcome_message_enabled: body.agent_welcome_message_enabled,
        agent_description: body.agent_description ? body.agent_description : "",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.error || "Failed to update agent" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error updating agent:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
