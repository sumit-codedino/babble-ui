"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { InputField } from "@/components/forms/FormFields";
import { Button } from "@/components/ui/Button";
import { DocumentIcon } from "@/components/icons";
import toast from "react-hot-toast";

export default function ParticipantPage() {
  const { userId, userType } = useAuth();
  const router = useRouter();
  const [roomLink, setRoomLink] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseRoomLink = (link: string) => {
    try {
      const url = new URL(link);
      const pathParts = url.pathname.split("/");
      const roomSidIndex = pathParts.indexOf("room");

      if (roomSidIndex === -1 || roomSidIndex + 1 >= pathParts.length) {
        throw new Error("Invalid room link format");
      }

      const roomSid = pathParts[roomSidIndex + 1];
      const sessionId = url.searchParams.get("sessionId");

      if (!roomSid || !sessionId) {
        throw new Error("Room SID or Session ID missing from link");
      }

      return { roomSid, sessionId };
    } catch (err) {
      throw new Error(
        "Invalid room link format. Please paste a valid room link."
      );
    }
  };

  const handleValidateAndJoin = async () => {
    if (!roomLink.trim()) {
      setError("Please enter a room link");
      return;
    }

    if (!userId || !userType) {
      setError("User information not available. Please login again.");
      return;
    }

    setIsValidating(true);
    setError(null);

    try {
      // Parse the room link
      const { roomSid, sessionId } = parseRoomLink(roomLink);

      // Call validate-session API
      const response = await fetch("/api/validate-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          session_id: sessionId,
          userId: userId,
          userType: userType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to validate session");
      }

      // If validation successful, redirect to room page with sessionId
      // The room_name will be available in the response and can be displayed on the room page
      router.push(
        `/room/${roomSid}/participant?sessionId=${sessionId}&roomName=${encodeURIComponent(
          data.room_name || ""
        )}`
      );
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to validate session";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bricolage font-bold text-[#1E1E1E]">
          Participant Dashboard
        </h1>
        <p className="text-lg font-sf-pro text-[#8D8D8D]">
          Welcome, {userId || "Participant"}!
        </p>
      </div>

      <div className="bg-white rounded-[36px] p-8 md:p-12 max-w-2xl w-full mx-4 border-2 border-[#F9D2D2] shadow-lg">
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center p-4 lg:p-5 rounded-full bg-[rgba(255,146,142,0.38)] mx-auto w-fit mb-6">
              <div className="flex items-center justify-center w-[100px] h-[100px] lg:w-[120px] lg:h-[120px] p-3 lg:p-4 rounded-full bg-[#38b566]">
                <span className="font-bricolage text-[50px] lg:text-[60px] font-semibold leading-[50px] lg:leading-[60px] text-white">
                  P
                </span>
              </div>
            </div>
            <h2 className="text-2xl font-bricolage font-bold text-[#1E1E1E] mb-2">
              Join a Room
            </h2>
            <p className="text-[#8D8D8D] font-sf-pro text-sm">
              Paste your room link below to join a session
            </p>
          </div>

          {/* Room Link Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-sf-pro font-medium text-[#444] mb-2">
                Room Link
              </label>
              <InputField
                type="text"
                placeholder="Paste room link here (e.g., http://localhost:3000/room/RM_xxx/participant?sessionId=xxx)"
                value={roomLink}
                onChange={(e) => {
                  setRoomLink(e.target.value);
                  setError(null);
                }}
                icon={<DocumentIcon />}
                disabled={isValidating}
              />
              {error && (
                <p className="mt-2 text-sm text-red-500 font-sf-pro">{error}</p>
              )}
            </div>

            <Button
              onClick={handleValidateAndJoin}
              variant="primary"
              size="lg"
              disabled={isValidating || !roomLink.trim()}
              loading={isValidating}
              className="w-full"
            >
              {isValidating ? "Validating..." : "Join Room"}
            </Button>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-bricolage font-semibold text-[#444]">
              User Information
            </h3>
            <div className="space-y-2 text-sm font-sf-pro">
              <div className="flex justify-between">
                <span className="text-[#8D8D8D]">User ID:</span>
                <span className="text-[#444] font-medium">
                  {userId || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8D8D8D]">User Type:</span>
                <span className="text-[#444] font-medium capitalize">
                  {userType || "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
