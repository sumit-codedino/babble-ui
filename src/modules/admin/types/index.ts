export interface Room {
  participant_count: number;
  empty_timeout: number;
  room_status: "active" | "completed" | "created";
  livekit_url: string;
  room_sid: string;
  agent_name: string;
  max_participants: number;
  participant_emails: string[];
  room_name: string;
  updated_at: string;
  created_at: string;
}

export interface ListRoomsResponse {
  message: string;
  status: "active" | "completed" | "created";
  count: number;
  rooms: Room[];
}

export interface DashboardStatsType {
  activeSessions: number;
  respondents: number;
  listeners: number;
}
