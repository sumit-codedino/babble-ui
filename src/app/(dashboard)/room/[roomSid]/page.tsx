"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  LiveKitRoom,
  VideoConference,
  useRoomContext,
} from "@livekit/components-react";
import "@livekit/components-styles";
import { Track } from "livekit-client";
import { Room } from "@/modules/admin/types";
import { ChatControls } from "@/modules/chat/components";
import toast from "react-hot-toast";

function CustomControls() {
  const room = useRoomContext();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  useEffect(() => {
    if (!room) return;

    const updateMuteState = () => {
      const micTrack = room.localParticipant.getTrackPublication(Track.Source.Microphone);
      setIsMuted(!micTrack || micTrack.isMuted);
    };

    const updateVideoState = () => {
      const cameraTrack = room.localParticipant.getTrackPublication(Track.Source.Camera);
      setIsVideoOff(!cameraTrack || cameraTrack.isMuted);
    };

    updateMuteState();
    updateVideoState();

    room.on("trackPublished", updateMuteState);
    room.on("trackUnpublished", updateMuteState);
    room.on("localTrackPublished", updateMuteState);
    room.on("localTrackUnpublished", updateMuteState);

    return () => {
      room.off("trackPublished", updateMuteState);
      room.off("trackUnpublished", updateMuteState);
      room.off("localTrackPublished", updateMuteState);
      room.off("localTrackUnpublished", updateMuteState);
    };
  }, [room]);

  const handleMicrophoneToggle = async () => {
    if (!room) return;
    const micTrack = room.localParticipant.getTrackPublication(Track.Source.Microphone);
    if (micTrack) {
      await micTrack.track?.setEnabled(micTrack.isMuted);
      setIsMuted(!micTrack.isMuted);
    }
  };

  const handleVideoToggle = async () => {
    if (!room) return;
    const cameraTrack = room.localParticipant.getTrackPublication(Track.Source.Camera);
    if (cameraTrack) {
      await cameraTrack.track?.setEnabled(cameraTrack.isMuted);
      setIsVideoOff(!cameraTrack.isMuted);
    }
  };

  const handlePause = () => {
    toast.info("Pause functionality coming soon");
  };

  const handleEndCall = async () => {
    if (room) {
      await room.disconnect();
    }
    // Navigate back to dashboard or rooms list
    window.location.href = "/dashboard";
  };

  return (
    <ChatControls
      onMicrophoneToggle={handleMicrophoneToggle}
      onVideoToggle={handleVideoToggle}
      onPause={handlePause}
      onEndCall={handleEndCall}
      isMuted={isMuted}
      isVideoOff={isVideoOff}
    />
  );
}

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomSid = params.roomSid as string;
  const [token, setToken] = useState<string | null>(null);
  const [serverUrl, setServerUrl] = useState<string | null>(null);
  const [roomInfo, setRoomInfo] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoomAndToken = async () => {
      try {
        setLoading(true);
        setError(null);

        // First, get room info from list-rooms API
        const roomsResponse = await fetch("/api/list-rooms", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: "active" }),
        });

        if (!roomsResponse.ok) {
          throw new Error("Failed to fetch room information");
        }

        const roomsData = await roomsResponse.json();
        const room = roomsData.rooms?.find((r: Room) => r.room_sid === roomSid);

        if (!room) {
          // Try other statuses
          const allStatuses = ["created", "completed"];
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

                // Generate access token
                const tokenResponse = await fetch("/api/livekit-token", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    roomName: foundRoom.room_name,
                    participantName: "User",
                    participantIdentity: `user-${Date.now()}`,
                  }),
                });

                if (!tokenResponse.ok) {
                  const errorData = await tokenResponse.json();
                  throw new Error(
                    errorData.error || "Failed to generate access token"
                  );
                }

                const tokenData = await tokenResponse.json();
                setToken(tokenData.token);
                setServerUrl(tokenData.url || foundRoom.livekit_url);
                return;
              }
            }
          }
          throw new Error("Room not found");
        }

        setRoomInfo(room);
        setServerUrl(room.livekit_url);

        // Generate access token
        const tokenResponse = await fetch("/api/livekit-token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            roomName: room.room_name,
            participantName: "User",
            participantIdentity: `user-${Date.now()}`,
          }),
        });

        if (!tokenResponse.ok) {
          const errorData = await tokenResponse.json();
          throw new Error(errorData.error || "Failed to generate access token");
        }

        const tokenData = await tokenResponse.json();
        setToken(tokenData.token);
        setServerUrl(tokenData.url || room.livekit_url);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to join room";
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (roomSid) {
      fetchRoomAndToken();
    }
  }, [roomSid]);

  const handleDisconnect = () => {
    router.push("/admin");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F8F9FA]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#38b566] mx-auto mb-4"></div>
          <p className="text-[#444] font-sf-pro">Joining room...</p>
        </div>
      </div>
    );
  }

  if (error || !token || !serverUrl) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F8F9FA]">
        <div className="text-center">
          <p className="text-red-500 font-sf-pro mb-4">
            {error || "Failed to join room"}
          </p>
          <button
            onClick={() => router.push("/admin")}
            className="px-4 py-2 bg-[#38b566] text-white rounded-lg hover:bg-[#d14a2f] transition-colors font-sf-pro"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <LiveKitRoom
      video={true}
      audio={true}
      token={token}
      serverUrl={serverUrl}
      connect={true}
      onDisconnected={handleDisconnect}
      className="h-screen"
    >
      <div className="flex flex-col h-screen bg-[#F8F9FA]">
        <div className="flex-1 min-h-0 overflow-hidden">
          <VideoConference />
        </div>
        <div className="flex-shrink-0 p-4 bg-white border-t border-[#E3E3E3]">
          <CustomControls />
        </div>
      </div>
    </LiveKitRoom>
  );
}
