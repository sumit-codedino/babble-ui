"use client";

import { useCallback, useState, useEffect, useRef } from "react";
import { Track } from "livekit-client";
import { useLocalParticipant, useRoomContext } from "@livekit/components-react";
import {
    MicrophoneIcon,
    MicrophoneOffIcon,
    VideoIcon,
    VideoOffIcon,
    PauseIcon,
    PlayIcon,
    PhoneIcon,
} from "@/components/icons";
import { EndConversationModal } from "@/components/ui/EndConversationModal";

interface LiveKitChatControlsProps {
    onEndCall?: () => void;
    role?: "participant" | "listener";
}

// Small spinner component for loading states
const Spinner = () => (
    <div className="w-5 h-5 border-2 border-[#38b566] border-t-transparent rounded-full animate-spin" />
);

// Format seconds to MM:SS or HH:MM:SS
const formatTime = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
        return `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
};

/**
 * LiveKitChatControls - A styled control bar that integrates with LiveKit
 *
 * This component provides the same design as ChatControls but with actual
 * LiveKit track control functionality for microphone and camera.
 */
export function LiveKitChatControls({
    onEndCall,
    role = "participant",
}: LiveKitChatControlsProps) {
    const room = useRoomContext();
    const { localParticipant } = useLocalParticipant();

    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [isMicLoading, setIsMicLoading] = useState(false);
    const [isVideoLoading, setIsVideoLoading] = useState(false);
    const [isPauseLoading, setIsPauseLoading] = useState(false);
    const [showEndModal, setShowEndModal] = useState(false);

    // Timer state
    const [elapsedTime, setElapsedTime] = useState(0);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Start timer when component mounts
    useEffect(() => {
        timerRef.current = setInterval(() => {
            setElapsedTime((prev) => prev + 1);
        }, 1000);

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    // Sync state with actual track state
    useEffect(() => {
        if (!localParticipant) return;

        const updateMicState = () => {
            const micPub = localParticipant.getTrackPublication(
                Track.Source.Microphone
            );
            // If track exists and is not muted, mic is ON (not muted)
            const micEnabled = micPub?.track && !micPub.isMuted;
            setIsMuted(!micEnabled);
        };

        const updateCameraState = () => {
            const cameraPub = localParticipant.getTrackPublication(
                Track.Source.Camera
            );
            // If track exists and is not muted, camera is ON (not off)
            const cameraEnabled = cameraPub?.track && !cameraPub.isMuted;
            setIsVideoOff(!cameraEnabled);
        };

        // Initial state - run immediately
        updateMicState();
        updateCameraState();

        // Also check after a short delay to catch tracks that are still being published
        const initialSyncTimeout = setTimeout(() => {
            updateMicState();
            updateCameraState();
        }, 500);

        // Listen for track changes
        localParticipant.on("trackMuted", updateMicState);
        localParticipant.on("trackUnmuted", updateMicState);
        localParticipant.on("trackPublished", updateMicState);
        localParticipant.on("trackUnpublished", updateMicState);

        localParticipant.on("trackMuted", updateCameraState);
        localParticipant.on("trackUnmuted", updateCameraState);
        localParticipant.on("trackPublished", updateCameraState);
        localParticipant.on("trackUnpublished", updateCameraState);

        // Also listen to localTrackPublished for when tracks are first created
        localParticipant.on("localTrackPublished", updateMicState);
        localParticipant.on("localTrackPublished", updateCameraState);

        return () => {
            clearTimeout(initialSyncTimeout);

            localParticipant.off("trackMuted", updateMicState);
            localParticipant.off("trackUnmuted", updateMicState);
            localParticipant.off("trackPublished", updateMicState);
            localParticipant.off("trackUnpublished", updateMicState);

            localParticipant.off("trackMuted", updateCameraState);
            localParticipant.off("trackUnmuted", updateCameraState);
            localParticipant.off("trackPublished", updateCameraState);
            localParticipant.off("trackUnpublished", updateCameraState);

            localParticipant.off("localTrackPublished", updateMicState);
            localParticipant.off("localTrackPublished", updateCameraState);
        };
    }, [localParticipant]);

    const handleMicrophoneToggle = useCallback(async () => {
        if (!localParticipant || isMicLoading) return;

        setIsMicLoading(true);
        try {
            const micPub = localParticipant.getTrackPublication(
                Track.Source.Microphone
            );

            if (micPub?.track) {
                if (micPub.isMuted) {
                    await localParticipant.setMicrophoneEnabled(true);
                } else {
                    await localParticipant.setMicrophoneEnabled(false);
                }
            } else {
                await localParticipant.setMicrophoneEnabled(true);
            }
        } catch (error) {
            console.error("Failed to toggle microphone:", error);
        } finally {
            setIsMicLoading(false);
        }
    }, [localParticipant, isMicLoading]);

    const handleVideoToggle = useCallback(async () => {
        if (!localParticipant || isVideoLoading) return;

        setIsVideoLoading(true);
        try {
            const cameraPub = localParticipant.getTrackPublication(
                Track.Source.Camera
            );

            if (cameraPub?.track) {
                if (cameraPub.isMuted) {
                    await localParticipant.setCameraEnabled(true);
                } else {
                    await localParticipant.setCameraEnabled(false);
                }
            } else {
                await localParticipant.setCameraEnabled(true);
            }
        } catch (error) {
            console.error("Failed to toggle camera:", error);
        } finally {
            setIsVideoLoading(false);
        }
    }, [localParticipant, isVideoLoading]);

    const handlePause = useCallback(async () => {
        if (!localParticipant || isPauseLoading) return;

        setIsPauseLoading(true);
        try {
            const newPausedState = !isPaused;
            setIsPaused(newPausedState);

            if (newPausedState) {
                await localParticipant.setMicrophoneEnabled(false);
                await localParticipant.setCameraEnabled(false);
            } else {
                await localParticipant.setMicrophoneEnabled(true);
                await localParticipant.setCameraEnabled(true);
            }
        } catch (error) {
            console.error("Failed to toggle pause:", error);
        } finally {
            setIsPauseLoading(false);
        }
    }, [localParticipant, isPaused, isPauseLoading]);

    const handleEndCallClick = useCallback(() => {
        setShowEndModal(true);
    }, []);

    const handleConfirmEnd = useCallback(async () => {
        setShowEndModal(false);
        try {
            await room.disconnect();
        } catch (error) {
            console.error("Failed to disconnect:", error);
        }
        onEndCall?.();
    }, [room, onEndCall]);

    const handleCancelEnd = useCallback(() => {
        setShowEndModal(false);
    }, []);

    // Emoji reactions for listeners
    const emojis = ["👍", "❤️", "😊", "👏", "🎉"];

    const handleEmojiClick = (emoji: string) => {
        // You can implement sending emoji reaction to the room here
        console.log("Emoji clicked:", emoji);
        // For now, we'll just log it - can be extended to send via LiveKit data channel
    };

    // For listeners, show emojis on left, timer and leave button on right
    if (role === "listener") {
        return (
            <>
                <EndConversationModal
                    isOpen={showEndModal}
                    onClose={handleCancelEnd}
                    onConfirm={handleConfirmEnd}
                />
                <div className="flex items-center justify-between gap-[10px] md:gap-[26px] px-2 py-2 md:px-4 md:py-4 rounded-[40px] bg-gradient-to-r from-[#38b566] via-[#833422] to-[#833422] w-full max-w-[1360px] mx-auto">
                    {/* Left Side - Emoji Reactions (bubble style) */}
                    <div className="flex items-center gap-2 md:gap-3">
                        {emojis.map((emoji) => (
                            <button
                                key={emoji}
                                onClick={() => handleEmojiClick(emoji)}
                                className="flex items-center justify-center w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/40 hover:scale-110 transition-all cursor-pointer text-xl md:text-2xl"
                                aria-label={`React with ${emoji}`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>

                    {/* Right Side - Timer and Leave Button */}
                    <div className="flex items-center gap-[10px] md:gap-[26px]">
                        {/* Timer */}
                        <div className="flex items-center justify-center px-4 py-[10px] rounded-[30px] bg-white">
                            <span className="font-bricolage text-sm font-semibold text-black tabular-nums">
                                {formatTime(elapsedTime)}
                            </span>
                        </div>

                        {/* Leave Conversation Button */}
                        <button
                            onClick={handleEndCallClick}
                            className="flex items-center justify-center gap-1 md:gap-[10px] px-4 py-[10px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <PhoneIcon />
                            <span className="font-bricolage text-sm font-semibold text-black capitalize">
                                Leave Conversation
                            </span>
                        </button>
                    </div>
                </div>
            </>
        );
    }

    // For participants, show full controls
    return (
        <>
            <EndConversationModal
                isOpen={showEndModal}
                onClose={handleCancelEnd}
                onConfirm={handleConfirmEnd}
            />
            <div className="flex items-center justify-center gap-[10px] md:gap-[26px] px-2 py-2 md:px-4 md:py-4 rounded-[40px] bg-gradient-to-r from-[#38b566] via-[#833422] to-[#833422] w-full max-w-[1360px] mx-auto">
                {/* Microphone Button */}
                <button
                    onClick={handleMicrophoneToggle}
                    disabled={isMicLoading}
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                    aria-label={
                        isMuted ? "Unmute microphone" : "Mute microphone"
                    }
                >
                    {isMicLoading ? (
                        <Spinner />
                    ) : isMuted ? (
                        <MicrophoneOffIcon stroke="#141414" />
                    ) : (
                        <MicrophoneIcon stroke="#141414" />
                    )}
                </button>

                {/* Video Button */}
                <button
                    onClick={handleVideoToggle}
                    disabled={isVideoLoading}
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                    aria-label={isVideoOff ? "Turn on video" : "Turn off video"}
                >
                    {isVideoLoading ? (
                        <Spinner />
                    ) : isVideoOff ? (
                        <VideoOffIcon stroke="#141414" />
                    ) : (
                        <VideoIcon stroke="#141414" />
                    )}
                </button>

                {/* Pause Button */}
                <button
                    onClick={handlePause}
                    disabled={isPauseLoading}
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                    aria-label={
                        isPaused ? "Resume conversation" : "Pause conversation"
                    }
                >
                    {isPauseLoading ? (
                        <Spinner />
                    ) : isPaused ? (
                        <PlayIcon stroke="#141414" />
                    ) : (
                        <PauseIcon stroke="#141414" />
                    )}
                </button>

                {/* End Call Button */}
                <button
                    onClick={handleEndCallClick}
                    className="flex items-center justify-center gap-1 md:gap-[10px] px-4 py-[10px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                >
                    <PhoneIcon />
                    <span className="font-bricolage text-sm font-semibold text-black capitalize">
                        End Call
                    </span>
                </button>
            </div>
        </>
    );
}
