import { NextRequest, NextResponse } from "next/server";

interface ListRoomsRequest {
  status: "active" | "completed" | "created";
}

const VALID_STATUSES = ["active", "completed", "created"] as const;

export async function POST(request: NextRequest) {
  try {
    const body: ListRoomsRequest = await request.json();

    // Validate required fields
    if (!body.status || typeof body.status !== "string") {
      return NextResponse.json(
        { error: "status is required and must be a string" },
        { status: 400 }
      );
    }

    if (
      !VALID_STATUSES.includes(body.status as (typeof VALID_STATUSES)[number])
    ) {
      return NextResponse.json(
        { error: `status must be one of: ${VALID_STATUSES.join(", ")}` },
        { status: 400 }
      );
    }

    // Make API call to AWS endpoint
    const response = await fetch(
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev/list-rooms",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "Failed to list rooms" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Error listing rooms:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
