"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { AddIcon } from "@/components/icons";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  PageHeader,
  SearchBar,
  DashboardStats,
  DashboardSessionsTable,
  Pagination,
  StatusFilter,
  DashboardCreateSession,
} from "@/modules/admin/components";
import {
  type Room,
  type ListRoomsResponse,
  type DashboardStatsType,
} from "@/modules/admin/types";
import { EndConversationModal } from "@/components/ui/EndConversationModal";

export default function AdminDashboard() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<"active" | "completed" | "created">(
    "created"
  );
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [stats, setStats] = useState<DashboardStatsType | null>(null);
  const [showEndConversationModal, setShowEndConversationModal] =
    useState(false);
  const [roomToClose, setRoomToClose] = useState<string | null>(null);
  const [closingRoomName, setClosingRoomName] = useState<string | null>(null);

  const fetchActiveRoomsForStats = useCallback(async () => {
    try {
      const response = await fetch("/api/list-rooms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "active" }),
      });

      if (!response.ok) {
        // Don't throw error for stats, just set to default values
        setStats({
          activeSessions: 0,
          respondents: 0,
          listeners: 0,
        });
        return;
      }

      const data: ListRoomsResponse = await response.json();
      const activeRooms = data.rooms || [];

      // Calculate stats from active rooms
      const activeSessions = activeRooms.length;
      const respondents = activeSessions;
      const listeners = activeSessions; // Each active room has one listener/agent

      setStats({
        activeSessions,
        respondents,
        listeners,
      });
    } catch (err) {
      // Set default stats on error
      setStats({
        activeSessions: 0,
        respondents: 0,
        listeners: 0,
      });
    }
  }, []);

  const fetchRooms = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/list-rooms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch rooms");
      }

      const data: ListRoomsResponse = await response.json();
      setRooms(data.rooms || []);
      setTotalCount(data.count || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setRooms([]);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  useEffect(() => {
    // Always fetch active rooms for stats
    fetchActiveRoomsForStats();
  }, [fetchActiveRoomsForStats]);

  const handleStatusChange = (
    newStatus: "active" | "completed" | "created"
  ) => {
    setStatus(newStatus);
    setCurrentPage(1); // Reset to first page when status changes
  };

  const totalPages = Math.ceil(totalCount / 10) || 1;

  const handleDownloadRecording = async (roomSid: string) => {
    try {
      const room = rooms.find((r) => r.room_sid === roomSid);
      if (!room) {
        console.error("Room not found");
        return;
      }

      const response = await fetch("/api/download-media", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_name: room.room_name,
          media_type: "recording.mp4",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to download recording");
      }

      const data = await response.json();
      if (data.download_url) {
        // Open download URL in a new tab
        window.open(data.download_url, "_blank");
        toast.success("Opening recording in new tab");
      } else {
        toast.error("Download URL not found in response");
      }
    } catch (error) {
      console.error("Error downloading recording:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to download recording"
      );
    }
  };

  const handleDownloadTranscript = async (roomSid: string) => {
    try {
      const room = rooms.find((r) => r.room_sid === roomSid);
      if (!room) {
        console.error("Room not found");
        return;
      }

      const response = await fetch("/api/download-media", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_name: room.room_name,
          media_type: "transcript.json",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to download transcript");
      }

      const data = await response.json();
      if (data.download_url) {
        // Open download URL in a new tab
        window.open(data.download_url, "_blank");
        toast.success("Opening transcript in new tab");
      } else {
        toast.error("Download URL not found in response");
      }
    } catch (error) {
      console.error("Error downloading transcript:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to download transcript"
      );
    }
  };

  const handleDownloadSummary = async (roomSid: string) => {
    try {
      const room = rooms.find((r) => r.room_sid === roomSid);
      if (!room) {
        console.error("Room not found");
        return;
      }

      const response = await fetch("/api/download-media", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_name: room.room_name,
          media_type: "summary.json",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to download summary");
      }

      const data = await response.json();
      if (data.download_url) {
        // Open download URL in a new tab
        window.open(data.download_url, "_blank");
        toast.success("Opening summary in new tab");
      } else {
        toast.error("Download URL not found in response");
      }
    } catch (error) {
      console.error("Error downloading summary:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to download summary"
      );
    }
  };

  const handleCreateSuccess = () => {
    // Refresh the rooms list and stats after creating a new room
    fetchRooms();
    fetchActiveRoomsForStats();
  };

  const handleEndConversationClick = (roomName: string) => {
    setRoomToClose(roomName);
    setShowEndConversationModal(true);
  };

  const handleCloseEndConversationModal = () => {
    setShowEndConversationModal(false);
    setRoomToClose(null);
  };

  const handleCloseRoom = async () => {
    if (!roomToClose) return;

    try {
      setClosingRoomName(roomToClose);
      setShowEndConversationModal(false);

      const response = await fetch("/api/close-room", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ room_name: roomToClose }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to close room");
      }

      toast.success("Room closed successfully");
      // Refresh rooms list and stats
      fetchRooms();
      fetchActiveRoomsForStats();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to close room";
      toast.error(errorMessage);
    } finally {
      setClosingRoomName(null);
      setRoomToClose(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Dashboard"
        titleColor="text-foreground"
        actions={
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-4">
            <Button
              variant="primary"
              className="hidden sm:flex w-full sm:w-auto"
              onClick={() => router.push("/admin/agent-console")}
            >
              Agent Console
            </Button>
            <Button
              variant="primary"
              icon={<AddIcon />}
              className="hidden sm:flex w-full sm:w-auto"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Create Session
            </Button>
          </div>
        }
      />

      {stats !== null && <DashboardStats stats={stats} />}

      {/* Mobile Action Buttons - Shows only on small screens */}
      <div className="sm:hidden mb-6 space-y-3">
        <Button
          variant="primary"
          className="w-full"
          onClick={() => router.push("/admin/agent-console")}
        >
          Agent Console
        </Button>
        <Button
          variant="primary"
          icon={<AddIcon />}
          className="w-full"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Create Session
        </Button>
      </div>

      <div className="bg-card-bg border border-border rounded-[36px] p-6 lg:p-10 shadow-modern-lg">
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <h2 className="text-heading2 font-bricolage text-foreground font-bold">
              All Sessions
            </h2>

            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterBy="Session Name"
            />
          </div>

          <StatusFilter
            currentStatus={status}
            onStatusChange={handleStatusChange}
          />
        </div>

        {loading ? (
          <div className="p-6 text-center text-foreground font-sf-pro font-semibold">
            Loading rooms...
          </div>
        ) : error ? (
          <div className="p-6 text-center text-red-400 font-sf-pro font-semibold">
            {error}
          </div>
        ) : (
          <>
            <DashboardSessionsTable
              rooms={rooms}
              onDownloadRecording={handleDownloadRecording}
              onDownloadTranscript={handleDownloadTranscript}
              onDownloadSummary={handleDownloadSummary}
              onEndConversationClick={handleEndConversationClick}
              closingRoomName={closingRoomName}
            />

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </div>

      <DashboardCreateSession
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />

      <EndConversationModal
        isOpen={showEndConversationModal}
        onClose={handleCloseEndConversationModal}
        onConfirm={handleCloseRoom}
      />
    </>
  );
}
