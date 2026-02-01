import { NextRequest, NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";

interface TokenRequest {
  roomName: string;
  participantName: string;
  participantIdentity: string;
  role?: "participant" | "listener";
}

export async function POST(request: NextRequest) {
  try {
    const body: TokenRequest = await request.json();

    // Validate required fields
    if (!body.roomName || typeof body.roomName !== "string") {
      return NextResponse.json(
        { error: "roomName is required and must be a string" },
        { status: 400 }
      );
    }

    if (!body.participantName || typeof body.participantName !== "string") {
      return NextResponse.json(
        { error: "participantName is required and must be a string" },
        { status: 400 }
      );
    }

    if (
      !body.participantIdentity ||
      typeof body.participantIdentity !== "string"
    ) {
      return NextResponse.json(
        { error: "participantIdentity is required and must be a string" },
        { status: 400 }
      );
    }

    // Get LiveKit credentials from environment variables
    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;
    const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;

    if (!apiKey || !apiSecret) {
      return NextResponse.json(
        { error: "LiveKit credentials not configured" },
        { status: 500 }
      );
    }

    if (!livekitUrl) {
      return NextResponse.json(
        { error: "LiveKit URL not configured" },
        { status: 500 }
      );
    }

    // Determine role (default to participant)
    const role = body.role || "participant";

    // Format participant name - listeners should start with "observer_"
    let formattedName = body.participantName;
    if (role === "listener" && !formattedName.startsWith("observer_")) {
      formattedName = `${formattedName}`;
    }

    // Create access token
    const at = new AccessToken(apiKey, apiSecret, {
      identity: body.participantIdentity,
      name: formattedName,
    });

    // Grant permissions based on role
    if (role === "listener") {
      // Listeners can subscribe (watch/listen), can chat, but cannot publish video/audio
      at.addGrant({
        room: body.roomName,
        roomJoin: true,
        canPublish: false, // Cannot publish video/audio
        canSubscribe: true, // Can subscribe to see/hear others
        canPublishData: true, // Can send chat messages
      });
    } else {
      // Participants can publish video/audio, can subscribe to hear others, but cannot chat
      at.addGrant({
        room: body.roomName,
        roomJoin: true,
        canPublish: true, // Can publish video/audio
        canSubscribe: true, // Can subscribe to see/hear others (needed to hear audio)
        canPublishData: false, // Cannot send chat messages
      });
    }

    const token = await at.toJwt();

    return NextResponse.json({
      token,
      url: livekitUrl,
    });
  } catch (error) {
    console.error("Error generating LiveKit token:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
