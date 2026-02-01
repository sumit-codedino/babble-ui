import { type Room } from "@/modules/admin/types";
import {
  DownloadRecordingIcon,
  DownloadTranscriptIcon,
  DownloadSummaryIcon,
} from "@/components/icons";
import { RoomStatusBadge } from "./RoomStatusBadge";
import { SessionLoadingIndicator } from "./SessionLoadingIndicator";
import { Button } from "@/components/ui/Button";

interface DashboardSessionsTableProps {
  rooms: Room[];
  onDownloadRecording?: (roomSid: string) => void;
  onDownloadTranscript?: (roomSid: string) => void;
  onDownloadSummary?: (roomSid: string) => void;
  onEndConversationClick?: (roomName: string) => void;
  closingRoomName?: string | null;
}

const TABLE_HEADERS = [
  "Room Name",
  "Created On",
  "Completed On",
  "Agent Name",
  "Status",
  "Actions",
];

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function DashboardSessionsTable({
  rooms,
  onDownloadRecording,
  onDownloadTranscript,
  onDownloadSummary,
  onEndConversationClick,
  closingRoomName,
}: DashboardSessionsTableProps) {
  return (
    <div className="overflow-x-auto -mx-6 lg:-mx-10 px-6 lg:px-10">
      <div className="min-w-[800px]">
        {/* Table Header */}
        <div className="grid grid-cols-6 gap-4 p-6 bg-surface border border-border rounded-t-3xl">
          {TABLE_HEADERS.map((header) => (
            <div key={header} className="text-sm text-foreground font-sf-pro font-bold">
              {header}
            </div>
          ))}
        </div>

        {/* Table Rows */}
        {rooms.length === 0 ? (
          <div className="p-6 border-x border-b border-border bg-card-bg rounded-b-3xl text-center text-foreground font-sf-pro font-semibold">
            No rooms found
          </div>
        ) : (
          rooms.map((room, index) => (
            <div
              key={room.room_sid}
              className={`grid grid-cols-6 gap-4 p-6 border-x border-b border-border bg-card-bg ${
                index === rooms.length - 1 ? "rounded-b-3xl" : ""
              }`}
            >
              <div className="text-base text-foreground font-sf-pro font-bold">
                {room.room_name.split("_")[0]}
              </div>
              <div className="text-base text-foreground font-sf-pro font-semibold">
                {formatDate(room.created_at)}
              </div>
              <div className="text-base text-foreground font-sf-pro font-semibold">
                {room.room_status === "completed"
                  ? formatDate(room.updated_at)
                  : "Ongoing"}
              </div>
              <div className="text-base text-foreground font-sf-pro font-semibold">
                {room.agent_name}
              </div>
              <div className="flex items-center">
                <RoomStatusBadge status={room.room_status} variant="solid" />
              </div>
              <div className="flex items-center gap-2">
                {room.room_status === "created" ? (
                  <SessionLoadingIndicator />
                ) : room.room_status === "active" ? (
                  <Button
                    onClick={() => onEndConversationClick?.(room.room_name)}
                    variant="primary"
                    size="sm"
                    disabled={closingRoomName === room.room_name}
                    loading={closingRoomName === room.room_name}
                  >
                    End Conversation
                  </Button>
                ) : (
                  <>
                    <button
                      onClick={() => onDownloadRecording?.(room.room_sid)}
                      className="p-2 hover:bg-surface rounded-lg transition-colors text-foreground"
                      aria-label="Download recording"
                      title="Download recording"
                    >
                      <DownloadRecordingIcon className="text-foreground" stroke="currentColor" />
                    </button>
                    <button
                      onClick={() => onDownloadTranscript?.(room.room_sid)}
                      className="p-2 hover:bg-surface rounded-lg transition-colors text-foreground"
                      aria-label="Download transcript"
                      title="Download transcript"
                    >
                      <DownloadTranscriptIcon className="text-foreground" stroke="currentColor" />
                    </button>
                    <button
                      onClick={() => onDownloadSummary?.(room.room_sid)}
                      className="p-2 hover:bg-surface rounded-lg transition-colors text-foreground"
                      aria-label="Download summary"
                      title="Download summary"
                    >
                      <DownloadSummaryIcon className="text-foreground" stroke="currentColor" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
