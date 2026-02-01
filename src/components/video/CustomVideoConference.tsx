"use client";

import { useParticipants } from "@livekit/components-react";
import { ParticipantAvatarCard } from "./ParticipantAvatarCard";
import { useCallback, useMemo } from "react";

/**
 * CustomVideoConference - Visual wrapper around LiveKit functionality
 *
 * This component uses LiveKit's useParticipants() hook to get actual participants
 * from the LiveKit room. The avatars are purely visual - all video/audio functionality
 * is handled by LiveKit through the ParticipantAvatarCard component which uses LiveKit's
 * useTracks() hook to get and display actual video tracks.
 *
 * Design matches the ChatParticipants component styling.
 */
export function CustomVideoConference({
  hideListeners = false,
}: {
  hideListeners?: boolean;
}) {
  // Get participants from LiveKit room - this is LiveKit's actual functionality
  const participants = useParticipants();

  const isListenerParticipant = useCallback(
    (participant: (typeof participants)[0]) => {
      if (!hideListeners) return false;
      const identity = participant.identity?.toLowerCase() || "";
      const name = participant.name?.toLowerCase() || "";
      // Listener identities are minted with `observer_` prefix (see `/api/livekit-token`)
      return (
        identity.startsWith("observer_") ||
        identity.includes("listener") ||
        name.includes("listener") ||
        name.includes("observer") ||
        identity.includes("observer")
      );
    },
    [hideListeners, participants]
  );

  // Get remote participants (all non-local participants)
  const remoteParticipants = useMemo(
    () => participants.filter((p) => !p.isLocal && !isListenerParticipant(p)),
    [participants, isListenerParticipant]
  );

  const localParticipant = useMemo(
    () => participants.find((p) => p.isLocal),
    [participants]
  );

  // Order: Remote participants first (left), then local participant (right)
  // Optionally hide listeners/observers for participant views.
  const allParticipants = useMemo(() => {
    const all = localParticipant
      ? [...remoteParticipants, localParticipant]
      : remoteParticipants;
    return all;
  }, [localParticipant, remoteParticipants]);

  const total = allParticipants.length;

  // Determine role for each participant
  const getParticipantRole = (participant: (typeof allParticipants)[0]) => {
    const name = participant.name?.toLowerCase() || "";
    const identity = participant.identity?.toLowerCase() || "";

    // Check for participant keywords FIRST (important: participant names may contain "agent" from room name)
    if (identity.includes("participant") || name.includes("- participant")) {
      return "Participant";
    }

    // Check for listener/observer keywords
    if (
      name.includes("listener") ||
      identity.includes("listener") ||
      name.includes("observer") ||
      identity.includes("observer")
    ) {
      return "Listener";
    }

    // Check for AI agent - agents are moderators (use isAgent flag primarily)
    if (participant.isAgent) {
      return "Moderator";
    }

    // Check for moderator keywords
    if (name.includes("moderator") || identity.includes("moderator")) {
      return "Moderator";
    }

    // Local participant defaults to Participant
    if (participant.isLocal) {
      return "Participant";
    }

    // Remote participants without specific role keywords default to Participant
    return "Participant";
  };

  const moderatorIndex = allParticipants.findIndex(
    (p) => getParticipantRole(p) === "Moderator"
  );

  if (total === 0) {
    return (
      <div className="flex items-center justify-center h-full w-full rounded-[36px] border-2 border-[#F9D2D2] bg-[rgba(255,241,241,0.20)]">
        <p className="text-[#8D8D8D] font-bricolage font-semibold">
          Waiting for participants...
        </p>
      </div>
    );
  }

  // 2 participants: 50-50 vertically on small, 35-65 horizontally on md+
  if (total === 2) {
    return (
      <div className="flex flex-col md:flex-row items-center justify-center gap-[10px] md:gap-9 w-full h-full">
        {allParticipants.map((participant, index) => {
          const role = getParticipantRole(participant);
          const isModerator = role === "Moderator";
          const widthClass =
            index === 0
              ? "w-full md:w-[35%] h-1/2 md:h-full"
              : "w-full md:w-[65%] h-1/2 md:h-full";
          const moderatorClasses = isModerator
            ? "max-h-[500px] mx-auto flex items-center justify-center"
            : "";

          return (
            <div
              key={participant.identity}
              className={`${widthClass} ${moderatorClasses}`}
            >
              <ParticipantAvatarCard participant={participant} role={role} />
            </div>
          );
        })}
      </div>
    );
  }

  // 3 participants: Special layout
  if (total === 3) {
    const nonModerators =
      moderatorIndex !== -1
        ? allParticipants.filter((_, i) => i !== moderatorIndex)
        : [];
    const moderator =
      moderatorIndex !== -1 ? allParticipants[moderatorIndex] : null;

    return (
      <>
        {/* Small screens: Top row with 2 users (50-50), Bottom row with moderator (full width) */}
        <div className="flex flex-col md:hidden w-full h-full gap-[10px]">
          <div className="flex flex-row w-full h-1/2 gap-[10px]">
            {nonModerators.map((participant) => {
              const role = getParticipantRole(participant);
              return (
                <div key={participant.identity} className="w-1/2 h-full">
                  <ParticipantAvatarCard
                    participant={participant}
                    role={role}
                  />
                </div>
              );
            })}
          </div>
          {moderator && (
            <div className="w-full h-1/2 max-w-[500px] max-h-[600px] mx-auto flex items-center justify-center">
              <ParticipantAvatarCard participant={moderator} role="Moderator" />
            </div>
          )}
        </div>

        {/* Medium+ screens: Horizontal layout with equal widths */}
        <div className="hidden md:flex md:flex-row items-center justify-center w-full h-full gap-9">
          {allParticipants.map((participant) => {
            const role = getParticipantRole(participant);
            const isModerator = role === "Moderator";
            const moderatorClasses = isModerator
              ? "max-w-[500px] max-h-[600px] flex items-center justify-center"
              : "";
            return (
              <div
                key={participant.identity}
                className={`w-[33.33%] h-full ${moderatorClasses}`}
              >
                <ParticipantAvatarCard participant={participant} role={role} />
              </div>
            );
          })}
        </div>
      </>
    );
  }

  // Single participant
  if (total === 1) {
    const participant = allParticipants[0];
    const role = getParticipantRole(participant);
    return (
      <div className="flex items-center justify-center w-full h-full">
        <div className="w-full h-full max-w-[800px] max-h-[600px]">
          <ParticipantAvatarCard participant={participant} role={role} />
        </div>
      </div>
    );
  }

  // 4+ participants: Equal width grid layout
  const widthClass =
    total === 4
      ? "md:w-1/4"
      : total === 5
      ? "md:w-1/5"
      : total === 6
      ? "md:w-1/6"
      : "md:w-auto";
  const widthStyle = total > 6 ? { width: `${100 / total}%` } : undefined;

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-[10px] md:gap-9 w-full h-full">
      {allParticipants.map((participant) => {
        const role = getParticipantRole(participant);
        const isModerator = role === "Moderator";
        const moderatorClasses = isModerator
          ? "max-w-[500px] max-h-[600px] flex items-center justify-center"
          : "";
        return (
          <div
            key={participant.identity}
            className={`w-full ${widthClass} h-full ${moderatorClasses}`}
            style={widthStyle}
          >
            <ParticipantAvatarCard participant={participant} role={role} />
          </div>
        );
      })}
    </div>
  );
}
