import { NextRequest, NextResponse } from "next/server";

interface LoginRequest {
  userId: string;
  password: string;
}

interface BackendLoginResponse {
  success: boolean;
  userId?: string;
  userType?: "admin" | "participant" | "listener";
  error?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();

    // Validate required fields
    if (!body.userId || typeof body.userId !== "string") {
      return NextResponse.json(
        { error: "userId is required and must be a string", success: false },
        { status: 400 }
      );
    }

    if (!body.password || typeof body.password !== "string") {
      return NextResponse.json(
        { error: "password is required and must be a string", success: false },
        { status: 400 }
      );
    }

    // Get backend API URL from environment variable or use default
    const backendUrl =
      process.env.BACKEND_API_URL ||
      "https://yc6ra027r9.execute-api.us-east-1.amazonaws.com/dev";

    // Call backend API for login
    const response = await fetch(`${backendUrl}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: body.userId,
        password: body.password,
      }),
    });

    const data: BackendLoginResponse = await response.json();

    if (!response.ok || !data.success) {
      return NextResponse.json(
        {
          error: data.error || data.message || "Failed to login",
          success: false,
        },
        { status: response.status || 401 }
      );
    }

    if (!data.userId || !data.userType) {
      return NextResponse.json(
        {
          error: "Invalid response from server",
          success: false,
        },
        { status: 500 }
      );
    }

    // Return successful login response
    return NextResponse.json(
      {
        success: true,
        userId: data.userId,
        userType: data.userType,
        message: data.message || "Login successful",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in login API:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        success: false,
      },
      { status: 500 }
    );
  }
}
