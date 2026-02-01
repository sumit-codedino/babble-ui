"use client";

import { useState, useCallback } from "react";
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

interface ChatControlsProps {
    onMicrophoneToggle?: () => void;
    onVideoToggle?: () => void;
    onPause?: () => void;
    onEndCall?: () => void;
    isMuted?: boolean;
    isVideoOff?: boolean;
    isPaused?: boolean;
    role?: "participant" | "listener";
}

export function ChatControls({
    onMicrophoneToggle,
    onVideoToggle,
    onPause,
    onEndCall,
    isMuted = false,
    isVideoOff = false,
    isPaused = false,
    role = "participant",
}: ChatControlsProps) {
    const [showEndModal, setShowEndModal] = useState(false);

    const handleEndCallClick = useCallback(() => {
        setShowEndModal(true);
    }, []);

    const handleConfirmEnd = useCallback(() => {
        setShowEndModal(false);
        onEndCall?.();
    }, [onEndCall]);

    const handleCancelEnd = useCallback(() => {
        setShowEndModal(false);
    }, []);

    return (
        <>
            <EndConversationModal
                isOpen={showEndModal}
                onClose={handleCancelEnd}
                onConfirm={handleConfirmEnd}
            />
            <div className="flex items-center justify-center gap-[10px] md:gap-[26px] px-2 py-2 md:px-4 md:py-4 rounded-[40px] bg-gradient-to-r from-[#38b566] via-[#833422] to-[#833422] w-full mx-auto">
                {/* Microphone Button */}
                <button
                    onClick={onMicrophoneToggle}
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-label={
                        isMuted ? "Unmute microphone" : "Mute microphone"
                    }
                >
                    {isMuted ? (
                        <MicrophoneOffIcon stroke="#141414" />
                    ) : (
                        <MicrophoneIcon stroke="#141414" />
                    )}
                </button>

                {/* Video Button */}
                <button
                    onClick={onVideoToggle}
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-label={isVideoOff ? "Turn on video" : "Turn off video"}
                >
                    {isVideoOff ? (
                        <VideoOffIcon stroke="#141414" />
                    ) : (
                        <VideoIcon stroke="#141414" />
                    )}
                </button>

                {/* Pause Button */}
                <button
                    onClick={onPause}
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-label={
                        isPaused ? "Resume conversation" : "Pause conversation"
                    }
                >
                    {isPaused ? (
                        <PlayIcon stroke="#141414" />
                    ) : (
                        <PauseIcon stroke="#141414" />
                    )}
                </button>

                {/* End Call / Exit Call Button */}
                <button
                    onClick={handleEndCallClick}
                    className="flex items-center justify-center gap-1 md:gap-[10px] px-4 py-[10px] rounded-[30px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                >
                    <PhoneIcon />
                    <span className="font-bricolage text-sm font-semibold text-black capitalize">
                        {role === "participant" ? "End Call" : "Exit Call"}
                    </span>
                </button>
            </div>
        </>
    );
}
