"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { LiveKitRoom } from "@livekit/components-react";
import "@livekit/components-styles";
import { Room } from "@/modules/admin/types";
import { CustomVideoConference, LiveKitChatControls } from "@/components/video";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";

function JoinPage({
  role,
  onJoin,
  loading,
  roomName,
}: {
  role: "participant" | "listener";
  onJoin: () => void;
  loading: boolean;
  roomName?: string;
}) {
  return (
    <div className="flex items-center justify-center h-[calc(100svh-90px)] md:h-[calc(100svh-120px)]">
      <div className="bg-white rounded-[36px] p-8 md:p-12 max-w-md w-full mx-4 border-2 border-[#F9D2D2] shadow-lg">
        <div className="text-center">
          <div className="mb-6">
            <h1 className="text-3xl font-bricolage font-bold text-[#1E1E1E] mb-2">
              Joining as {role === "participant" ? "Participant" : "Listener"}
            </h1>
            {roomName && (
              <div className="mb-4">
                <p className="text-lg font-sf-pro font-semibold text-[#444] mb-1">
                  Room: {roomName}
                </p>
              </div>
            )}
            <p className="text-[#8D8D8D] font-sf-pro text-sm">
              {role === "participant"
                ? "You will be able to participate with video and audio"
                : "You will be able to watch and listen only"}
            </p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-center p-4 lg:p-5 rounded-full bg-[rgba(255,146,142,0.38)] mx-auto w-fit">
              <div className="flex items-center justify-center w-[100px] h-[100px] lg:w-[120px] lg:h-[120px] p-3 lg:p-4 rounded-full bg-[#38b566]">
                <span className="font-bricolage text-[50px] lg:text-[60px] font-semibold leading-[50px] lg:leading-[60px] text-white">
                  {role === "participant" ? "p" : "l"}
                </span>
              </div>
            </div>
          </div>

          <Button
            onClick={onJoin}
            variant="primary"
            size="lg"
            disabled={loading}
            loading={loading}
            className="w-full"
          >
            {loading ? "Joining Room..." : "Join Room"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex items-center justify-center h-[calc(100svh-90px)] md:h-[calc(100svh-120px)]">
      <div className="text-center">
        <div className="flex items-center justify-center p-4 rounded-full bg-[rgba(255,146,142,0.38)] mx-auto w-fit mb-4">
          <div className="w-12 h-12 rounded-full border-4 border-[#38b566] border-t-transparent animate-spin"></div>
        </div>
        <p className="text-[#1E1E1E] font-bricolage font-semibold">
          Loading room...
        </p>
      </div>
    </div>
  );
}

function ErrorState({
  error,
  onGoBack,
}: {
  error: string;
  onGoBack: () => void;
}) {
  return (
    <div className="flex items-center justify-center h-[calc(100svh-90px)] md:h-[calc(100svh-120px)]">
      <div className="text-center bg-white rounded-[36px] p-8 border-2 border-[#F9D2D2]">
        <p className="text-red-500 font-sf-pro mb-4">{error}</p>
        <Button onClick={onGoBack} variant="primary">
          Go Back
        </Button>
      </div>
    </div>
  );
}

export default function ParticipantRoomPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const roomSid = params.roomSid as string;
  const roomNameFromQuery = searchParams.get("roomName");
  const [token, setToken] = useState<string | null>(null);
  const [serverUrl, setServerUrl] = useState<string | null>(null);
  const [roomInfo, setRoomInfo] = useState<Room | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isJoining, setIsJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [displayRoomName, setDisplayRoomName] = useState<string | null>(
    roomNameFromQuery ? decodeURIComponent(roomNameFromQuery) : null
  );

  const fetchRoomInfo = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const allStatuses = ["active", "created", "completed"];
      for (const status of allStatuses) {
        const statusResponse = await fetch("/api/list-rooms", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        });

        if (statusResponse.ok) {
          const statusData = await statusResponse.json();
          const foundRoom = statusData.rooms?.find(
            (r: Room) => r.room_sid === roomSid
          );
          if (foundRoom) {
            setRoomInfo(foundRoom);
            setServerUrl(foundRoom.livekit_url);
            // Use room_name from API if available, otherwise keep the one from query params
            if (foundRoom.room_name) {
              setDisplayRoomName(foundRoom.room_name);
            }
            return;
          }
        }
      }
      throw new Error("Room not found");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch room information";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [roomSid]);

  useEffect(() => {
    if (roomSid) {
      fetchRoomInfo();
    }
  }, [roomSid, fetchRoomInfo]);

  const handleJoin = async () => {
    if (!roomInfo || !serverUrl) {
      toast.error("Room information not available");
      return;
    }

    try {
      setIsJoining(true);
      setError(null);

      // Extract agent name from room name (e.g., "assistant-agent-c9dde7a4" -> "assistant-agent")
      const agentName =
        roomInfo.agent_name ||
        roomInfo.room_name.split("-").slice(0, -1).join("-") ||
        "Agent";
      const displayName = `${agentName} - Participant`;

      const tokenResponse = await fetch("/api/livekit-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomName: roomInfo.room_name,
          participantName: displayName,
          participantIdentity: `participant-${Date.now()}`,
          role: "participant",
        }),
      });

      if (!tokenResponse.ok) {
        const errorData = await tokenResponse.json();
        throw new Error(errorData.error || "Failed to generate access token");
      }

      const tokenData = await tokenResponse.json();
      setToken(tokenData.token);
      setServerUrl(tokenData.url || serverUrl);
      setHasJoined(true);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to join room";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsJoining(false);
    }
  };

  const handleDisconnect = () => {
    router.push("/participant");
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error && !roomInfo) {
    return (
      <ErrorState error={error} onGoBack={() => router.push("/participant")} />
    );
  }

  if (!hasJoined || !token || !serverUrl) {
    return (
      <JoinPage
        role="participant"
        onJoin={handleJoin}
        loading={isJoining}
        roomName={displayRoomName || undefined}
      />
    );
  }

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* Hide LiveKit's default control bar/toolbar - but keep video grid visible */
            .lk-video-conference > nav,
            .lk-video-conference [role="toolbar"],
            .lk-video-conference [data-lk-control-bar],
            [class*="lk-control-bar"],
            [class*="ControlBar"],
            /* Hide individual control buttons in toolbar */
            .lk-video-conference button[aria-label*="Microphone"],
            .lk-video-conference button[aria-label*="Camera"],
            .lk-video-conference button[aria-label*="Share"],
            .lk-video-conference button[aria-label*="Chat"],
            .lk-video-conference button[aria-label*="Leave"],
            /* Alternative selectors for toolbar */
            [class*="lk-toolbar"],
            [class*="lk-controls"] {
              display: none !important;
            }
          `,
        }}
      />
      <LiveKitRoom
        video={true}
        audio={true}
        token={token}
        serverUrl={serverUrl}
        connect={true}
        onDisconnected={handleDisconnect}
        className="h-full"
      >
        <div className="flex flex-col gap-[10px] md:gap-8 h-[calc(100svh-90px)] md:h-[calc(100svh-120px)]">
          {/* Video Conference Area */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <CustomVideoConference hideListeners />
          </div>

          {/* Control Bar - matching chat page design with LiveKit integration */}
          <div className="flex-shrink-0">
            <LiveKitChatControls
              onEndCall={handleDisconnect}
              role="participant"
            />
          </div>
        </div>
      </LiveKitRoom>
    </>
  );
}
