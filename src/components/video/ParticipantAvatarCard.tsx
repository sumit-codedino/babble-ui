"use client";

import { Participant, Track } from "livekit-client";
import { useTracks, useRoomContext } from "@livekit/components-react";
import { useMemo, useEffect, useRef, useState, useCallback } from "react";

interface ParticipantAvatarCardProps {
  participant: Participant;
  role?: string;
}

// Get display name from participant and room metadata
function getDisplayName(
  participant: Participant,
  roomMetadata?: Record<string, any>,
  participantRole?: string
): string {
  // Check if this is an AI agent - use agent name from participant metadata
  if (participant.isAgent) {
    // Try to get agent name from participant metadata if available
    const participantMetadata = participant.metadata
      ? JSON.parse(participant.metadata)
      : null;
    if (participantMetadata?.agent_name) {
      return participantMetadata.agent_name;
    }
    // Default name for AI agent
    return "Meera";
  }

  // Get username from room metadata based on participant role
  // Room metadata structure: { "agent_id": ..., "participant_userId": ..., "listener_userId": ... }
  if (roomMetadata) {
    const role = participantRole?.toLowerCase() || "";
    
    // If participant is a listener, use listener_userId
    if (role === "listener" && roomMetadata.listener_userId) {
      return roomMetadata.listener_userId;
    }
    
    // If participant is a participant (not agent), use participant_userId
    if (role === "participant" && roomMetadata.participant_userId) {
      return roomMetadata.participant_userId;
    }
  }

  // Fallback: Try to get name from participant metadata
  if (participant.metadata) {
    try {
      const participantMetadata = JSON.parse(participant.metadata);
      if (participantMetadata?.username || participantMetadata?.name) {
        return participantMetadata.username || participantMetadata.name;
      }
    } catch (e) {
      // Ignore parse errors
    }
  }

  // Fallback: Use participant name or identity
  const userName = participant.name || participant.identity || "";

  // If name contains " - " (format: "Name - Role"), extract just the name part
  if (userName && userName.includes(" - ")) {
    const parts = userName.split(" - ");
    const namePart = parts[0];
    // Remove "observer_" prefix if present
    const cleanName = namePart.replace(/^observer_/, "");
    // Format the name nicely (e.g., "assistant-agent" -> "Assistant Agent")
    return cleanName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  // Otherwise, format the name
  return (
    userName
      .replace(/^observer_/, "")
      .replace(/^(participant|listener|moderator)-/i, "")
      .replace(/-/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ") || "Participant"
  );
}

// Determine role from participant metadata or identity
function getRole(participant: Participant, providedRole?: string): string {
  if (providedRole) return providedRole;

  const identity = participant.identity?.toLowerCase() || "";
  const name = participant.name?.toLowerCase() || "";

  // Check for participant keywords FIRST (important: participant names may contain "agent" from room name)
  if (identity.includes("participant") || name.includes("- participant")) {
    return "Participant";
  }

  // Check for listener/observer keywords
  if (
    identity.includes("listener") ||
    name.includes("listener") ||
    identity.includes("observer") ||
    name.includes("observer")
  ) {
    return "Listener";
  }

  // Check for AI agent - agents are moderators (use isAgent flag primarily)
  if (participant.isAgent) {
    return "Moderator";
  }

  // Check for moderator keywords
  if (identity.includes("moderator") || name.includes("moderator")) {
    return "Moderator";
  }

  // Local participant defaults to Participant
  if (participant.isLocal) {
    return "Participant";
  }

  // Remote participants without specific role keywords default to Participant
  return "Participant";
}

export function ParticipantAvatarCard({
  participant,
  role: providedRole,
}: ParticipantAvatarCardProps) {
  const [, forceUpdate] = useState({});
  const [audioLevel, setAudioLevel] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Use LiveKit's useTracks hook to get all tracks - this is LiveKit's actual functionality
  const videoTracks = useTracks(
    [Track.Source.Camera, Track.Source.ScreenShare],
    {
      onlySubscribed: false,
    }
  );

  const audioTracks = useTracks([Track.Source.Microphone], {
    onlySubscribed: false,
  });

  // Find tracks for this specific participant - LiveKit manages this
  const videoTrack = videoTracks.find(
    (track) =>
      track.participant === participant && track.publication?.kind === "video"
  );

  const audioTrack = audioTracks.find(
    (track) =>
      track.participant === participant && track.publication?.kind === "audio"
  );

  // Compute hasVideo - check all conditions
  const hasVideo = useMemo(() => {
    if (!videoTrack?.publication) return false;

    const publication = videoTrack.publication;
    const track = publication.track;

    // Video should be shown if:
    // 1. Publication is subscribed
    // 2. Publication is not muted
    // 3. Track exists and is not muted/disabled
    return (
      publication.isSubscribed &&
      !publication.isMuted &&
      (track ? !track.isMuted : true)
    );
  }, [
    videoTrack?.publication?.isSubscribed,
    videoTrack?.publication?.isMuted,
    videoTrack?.publication?.track?.isMuted,
  ]);

  // Listen to track state changes to force re-render
  useEffect(() => {
    const publication = videoTrack?.publication;
    const track = publication?.track;

    const updateState = () => {
      forceUpdate({});
    };

    if (publication) {
      publication.on("muted", updateState);
      publication.on("unmuted", updateState);
      publication.on("subscribed", updateState);
      publication.on("unsubscribed", updateState);
    }

    if (track) {
      track.on("muted", updateState);
      track.on("unmuted", updateState);
    }

    return () => {
      if (publication) {
        publication.off("muted", updateState);
        publication.off("unmuted", updateState);
        publication.off("subscribed", updateState);
        publication.off("unsubscribed", updateState);
      }
      if (track) {
        track.off("muted", updateState);
        track.off("unmuted", updateState);
      }
    };
  }, [videoTrack?.publication, videoTrack?.publication?.track]);

  // Refs for video and audio elements
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Handle video track attachment/detachment
  useEffect(() => {
    const videoEl = videoRef.current;
    const track = videoTrack?.publication?.track;

    if (videoEl && track && hasVideo) {
      track.attach(videoEl);
      return () => {
        track.detach(videoEl);
      };
    }
  }, [videoTrack?.publication?.track, hasVideo]);

  // Handle audio track attachment/detachment
  // IMPORTANT: Only attach audio for remote participants to prevent echo
  useEffect(() => {
    // Skip audio attachment for local participant to prevent hearing own voice
    if (participant.isLocal) {
      return;
    }

    const audioEl = audioRef.current;
    const publication = audioTrack?.publication;
    const track = publication?.track;

    // Only attach if:
    // 1. Audio element exists
    // 2. Track exists
    // 3. Publication is subscribed (for remote participants)
    // 4. Publication is not muted
    if (
      audioEl &&
      track &&
      publication?.isSubscribed &&
      !publication?.isMuted
    ) {
      track.attach(audioEl);
      return () => {
        track.detach(audioEl);
      };
    }
  }, [
    audioTrack?.publication?.track,
    audioTrack?.publication?.isSubscribed,
    audioTrack?.publication?.isMuted,
    participant.isLocal,
  ]);

  // Audio level analysis for dynamic rings
  const analyzeAudio = useCallback(() => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    // Calculate average volume
    const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
    const normalizedLevel = Math.min(average / 128, 1); // Normalize to 0-1

    setAudioLevel(normalizedLevel);
    setIsSpeaking(normalizedLevel > 0.1); // Speaking threshold

    animationFrameRef.current = requestAnimationFrame(analyzeAudio);
  }, []);

  // Setup audio analyzer for the participant's audio track
  useEffect(() => {
    const track = audioTrack?.publication?.track;

    if (!track) {
      setAudioLevel(0);
      setIsSpeaking(false);
      return;
    }

    // Get the MediaStreamTrack
    const mediaStreamTrack = track.mediaStreamTrack;
    if (!mediaStreamTrack) return;

    try {
      // Create audio context and analyzer
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.smoothingTimeConstant = 0.8;

      // Create a media stream from the track
      const mediaStream = new MediaStream([mediaStreamTrack]);
      const source =
        audioContextRef.current.createMediaStreamSource(mediaStream);
      source.connect(analyserRef.current);

      // Start analyzing
      analyzeAudio();
    } catch (error) {
      console.error("Failed to setup audio analyzer:", error);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [audioTrack?.publication?.track, analyzeAudio]);

  const room = useRoomContext();

  // Parse room metadata to get usernames
  const roomMetadata = useMemo(() => {
    if (!room?.metadata) return undefined;
    try {
      return JSON.parse(room.metadata);
    } catch (e) {
      console.error("Failed to parse room metadata:", e);
      return undefined;
    }
  }, [room?.metadata]);

  // Determine role first, as it's needed for display name lookup
  const role = useMemo(
    () => getRole(participant, providedRole),
    [participant, providedRole]
  );

  const displayName = useMemo(
    () => getDisplayName(participant, roomMetadata, role),
    [participant, roomMetadata, role]
  );

  const isModerator = role.toLowerCase() === "moderator";

  // Card styles matching black and white theme
  const getCardStyles = () => {
    if (isModerator) {
      return "border-4 border-foreground bg-surface shadow-modern-lg ring-2 ring-foreground/50";
    }
    return "border-2 border-border bg-card-bg shadow-modern-md";
  };

  // Get initial for avatar
  const getInitial = () => {
    return displayName.charAt(0).toLowerCase();
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center h-full w-full px-4 py-3 md:px-8 md:py-6 lg:px-[30px] lg:py-8 rounded-[36px] ${getCardStyles()}`}
    >
      {/* LiveKit audio track - hidden audio element for audio playback */}
      {/* Only render audio element for remote participants to prevent echo */}
      {!participant.isLocal && audioTrack?.publication?.track && (
        <audio
          ref={audioRef}
          autoPlay
          playsInline
          style={{ display: "none" }}
        />
      )}

      {/* LiveKit video track - this is the actual LiveKit video feed */}
      {hasVideo && videoTrack?.publication?.track ? (
        <div className="absolute inset-0 w-full h-full rounded-[36px] overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
            muted={participant.isLocal}
          />
          {/* Audio indicator overlay for video */}
          {isSpeaking && (
            <div className="absolute inset-0 rounded-[36px] border-4 border-foreground animate-pulse pointer-events-none" />
          )}
        </div>
      ) : (
        /* Custom avatar card when no video - matches ChatParticipants design */
        <>
          {isModerator ? (
            <div className="relative">
              {/* Dynamic outer rings for moderator */}
              {isSpeaking && (
                <>
                  <div
                    className="absolute inset-0 rounded-full bg-foreground/20 transition-transform duration-100"
                    style={{
                      transform: `scale(${1.3 + audioLevel * 0.4})`,
                      left: "-15%",
                      top: "-15%",
                      width: "130%",
                      height: "130%",
                    }}
                  />
                  <div
                    className="absolute inset-0 rounded-full bg-foreground/30 transition-transform duration-100"
                    style={{
                      transform: `scale(${1.15 + audioLevel * 0.2})`,
                      left: "-7.5%",
                      top: "-7.5%",
                      width: "115%",
                      height: "115%",
                    }}
                  />
                </>
              )}
              <div className="relative w-[100px] h-[100px] lg:w-[120px] lg:h-[120px] rounded-full bg-surface border-4 border-foreground flex items-center justify-center shadow-modern-lg">
                <span className="font-bricolage text-3xl lg:text-4xl font-bold text-foreground">
                  {getInitial().toUpperCase()}
                </span>
              </div>
            </div>
          ) : (
            <div className="relative">
              {/* Dynamic outer rings for participant */}
              {isSpeaking && (
                <>
                  <div
                    className="absolute rounded-full bg-foreground/15 transition-transform duration-100"
                    style={{
                      transform: `scale(${1 + audioLevel * 0.3})`,
                      left: "-20%",
                      top: "-20%",
                      width: "140%",
                      height: "140%",
                    }}
                  />
                  <div
                    className="absolute rounded-full bg-foreground/25 transition-transform duration-100"
                    style={{
                      transform: `scale(${1 + audioLevel * 0.15})`,
                      left: "-10%",
                      top: "-10%",
                      width: "120%",
                      height: "120%",
                    }}
                  />
                </>
              )}
              <div
                className="relative flex items-center justify-center p-4 lg:p-5 rounded-full bg-surface/50 transition-transform duration-100"
                style={{
                  transform: isSpeaking
                    ? `scale(${1 + audioLevel * 0.05})`
                    : "scale(1)",
                }}
              >
                <div className="flex items-center justify-center w-[100px] h-[100px] lg:w-[120px] lg:h-[120px] p-3 lg:p-4 rounded-full bg-foreground shadow-modern-md">
                  <span className="font-bricolage text-[50px] lg:text-[60px] font-bold leading-[50px] lg:leading-[60px] text-background">
                    {getInitial()}
                  </span>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Name and role label at bottom left - matches black and white theme */}
      <div className="absolute bottom-3 left-4 md:bottom-6 md:left-8 lg:bottom-6 lg:left-[30px] font-bricolage text-base md:text-2xl font-bold text-foreground capitalize">
        {displayName} - {role}
      </div>
    </div>
  );
}
