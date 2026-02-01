import { NextRequest, NextResponse } from "next/server";

interface CreateRoomRequest {
  participant_userId: string[];
  agent_id: string;
  listener_userId: string;
  room_name: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateRoomRequest = await request.json();

    // Validate required fields
    if (
      !body.participant_userId ||
      typeof body.participant_userId !== "string"
    ) {
      return NextResponse.json(
        { error: "participant_userId is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.agent_id || typeof body.agent_id !== "string") {
      return NextResponse.json(
        { error: "agent_id is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.listener_userId || typeof body.listener_userId !== "string") {
      return NextResponse.json(
        { error: "listener_userId is required and must be a string" },
        { status: 400 }
      );
    }

    // Make API call to AWS endpoint
    const response = await fetch(
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev/create-room",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          participant_userId: body.participant_userId,
          agent_id: body.agent_id,
          listener_userId: body.listener_userId,
          room_name: body.room_name,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "Failed to create room" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error creating room:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
