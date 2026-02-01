import { NextRequest, NextResponse } from "next/server";

interface CloseRoomRequest {
  room_name: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CloseRoomRequest = await request.json();

    // Validate required fields
    if (!body.room_name || typeof body.room_name !== "string") {
      return NextResponse.json(
        { error: "room_name is required and must be a string" },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Make API call to backend endpoint
    const response = await fetch(`${backendUrl}/close-room`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        room_name: body.room_name,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.error || "Failed to close room" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error closing room:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
