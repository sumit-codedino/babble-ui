import { NextRequest, NextResponse } from "next/server";

interface GetUsersRequest {
  userType: "participant" | "listener";
}

interface BackendUser {
  userId: string;
  userType: "participant" | "listener";
  password: string;
  created_at: string;
  updated_at: string;
}

interface BackendGetUsersResponse {
  message?: string;
  success: boolean;
  count: number;
  users: BackendUser[];
  error?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GetUsersRequest = await request.json();

    // Validate required fields
    if (!body.userType || typeof body.userType !== "string") {
      return NextResponse.json(
        { error: "userType is required and must be a string", success: false },
        { status: 400 }
      );
    }

    if (!["participant", "listener"].includes(body.userType)) {
      return NextResponse.json(
        {
          error: "userType must be 'participant' or 'listener'",
          success: false,
        },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Call backend API for get-users
    const response = await fetch(`${backendUrl}/get-users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userType: body.userType,
      }),
    });

    const data: BackendGetUsersResponse = await response.json();

    if (!response.ok || !data.success) {
      return NextResponse.json(
        {
          error: data.error || data.message || "Failed to get users",
          success: false,
        },
        { status: response.status || 500 }
      );
    }

    // Return successful response
    return NextResponse.json(
      {
        success: true,
        count: data.count || 0,
        users: data.users || [],
        message: data.message || "Users retrieved successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in get-users API:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        success: false,
      },
      { status: 500 }
    );
  }
}
