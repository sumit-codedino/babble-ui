import { NextRequest, NextResponse } from "next/server";

interface DownloadMediaRequest {
  room_name: string;
  media_type: "recording.mp4" | "transcript.json" | "summary.json";
}

export async function POST(request: NextRequest) {
  try {
    const body: DownloadMediaRequest = await request.json();

    // Validate required fields
    if (!body.room_name || typeof body.room_name !== "string") {
      return NextResponse.json(
        { error: "room_name is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.media_type || typeof body.media_type !== "string") {
      return NextResponse.json(
        { error: "media_type is required and must be a string" },
        { status: 400 }
      );
    }

    // Make API call to AWS endpoint
    const response = await fetch(
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev/get-media",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_name: body.room_name,
          media_type: body.media_type,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "Failed to download media" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error downloading media:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
