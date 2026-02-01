"use client";

import { useState, useRef, useEffect } from "react";
import { useChat, useRemoteParticipants } from "@livekit/components-react";
import Image from "next/image";

// Send icon component
const SendIcon = () => (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M14 12H4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M14 12L10 16"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M14 12L10 8"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M20 4V20"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

interface ChatMessage {
    id: string;
    message: string;
    from: "user" | "agent";
    timestamp: Date;
}

export function ListenerChatPanel() {
    const { send, chatMessages } = useChat();
    const participants = useRemoteParticipants();
    const [message, setMessage] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [localMessages, setLocalMessages] = useState<ChatMessage[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Check if AI agent is available
    const isAgentAvailable = participants.some((p) => p.isAgent);

    // Get agent name for display
    const agentParticipant = participants.find((p) => p.isAgent);
    
    // Get clean agent name - handle agent ID pattern (e.g., "Agent AJ_xxxxx")
    const getAgentDisplayName = () => {
        if (!agentParticipant) return "Vexa Supervisor";
        
        const name = agentParticipant.name || "";
        
        // Check if name matches agent ID pattern
        if (/^Agent\s+AJ_/i.test(name)) {
            // Try to get agent name from metadata if available
            try {
                const metadata = agentParticipant.metadata 
                    ? JSON.parse(agentParticipant.metadata) 
                    : null;
                if (metadata?.agent_name) {
                    return metadata.agent_name;
                }
            } catch {
                // Ignore JSON parse errors
            }
            // Default name for AI agent
            return "Meera";
        }
        
        return name || "Vexa Supervisor";
    };
    
    const agentName = getAgentDisplayName();

    // Scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [localMessages, chatMessages]);

    // Sync LiveKit chat messages to local state
    useEffect(() => {
        if (chatMessages && chatMessages.length > 0) {
            const newMessages: ChatMessage[] = chatMessages.map((msg, index) => ({
                id: `lk-${index}-${msg.timestamp}`,
                message: msg.message,
                from: msg.from?.isAgent ? "agent" : "user",
                timestamp: new Date(msg.timestamp),
            }));
            setLocalMessages(newMessages);
        }
    }, [chatMessages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || isSending) return;

        const userMessage: ChatMessage = {
            id: `user-${Date.now()}`,
            message: message.trim(),
            from: "user",
            timestamp: new Date(),
        };

        setLocalMessages((prev) => [...prev, userMessage]);
        setIsSending(true);

        try {
            await send(message);
            setMessage("");
        } catch (error) {
            console.error("Failed to send message:", error);
            // Remove the optimistic message on error
            setLocalMessages((prev) =>
                prev.filter((m) => m.id !== userMessage.id)
            );
        } finally {
            setIsSending(false);
        }
    };

    const isSendDisabled =
        isSending || !isAgentAvailable || message.trim().length === 0;

    return (
        <div className="flex flex-col h-full bg-white rounded-[20px] border border-[#E3E3E3] overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E3E3E3]">
                <div className="w-12 h-12 rounded-full bg-[#F9E7D2] flex items-center justify-center overflow-hidden">
                    <Image
                        src="/survey.png"
                        alt="Vexa Supervisor"
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h3 className="font-bricolage font-bold text-lg text-[#1E1E1E]">
                        {agentName}
                    </h3>
                    <p className="text-xs text-[#8D8D8D] font-sf-pro">
                        {isAgentAvailable ? "Online" : "Connecting..."}
                    </p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {localMessages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-[#8D8D8D] font-sf-pro text-sm text-center">
                            {isAgentAvailable
                                ? "Start a conversation with the AI..."
                                : "Waiting for AI agent to connect..."}
                        </p>
                    </div>
                ) : (
                    localMessages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${
                                msg.from === "user"
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >
                            <div
                                className={`max-w-[85%] px-4 py-3 rounded-[16px] ${
                                    msg.from === "user"
                                        ? "bg-[#F9D2D2] text-[#1E1E1E]"
                                        : "bg-[#F5F0EB] text-[#1E1E1E]"
                                }`}
                            >
                                <p className="font-sf-pro text-sm leading-relaxed">
                                    {msg.message}
                                </p>
                            </div>
                        </div>
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="px-5 py-4 border-t border-[#E3E3E3]">
                <form
                    onSubmit={handleSendMessage}
                    className="flex items-center gap-3"
                >
                    <input
                        ref={inputRef}
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                            isAgentAvailable
                                ? "Type your message here..."
                                : "Waiting for AI agent..."
                        }
                        disabled={!isAgentAvailable}
                        className="flex-1 px-4 py-3 rounded-[30px] border border-[#E3E3E3] bg-white outline-none font-sf-pro text-sm text-[#444] placeholder:text-[#8D8D8D] focus:border-[#38b566] transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={isSendDisabled}
                        className="flex items-center justify-center w-[48px] h-[48px] rounded-full bg-gradient-to-r from-[#38b566] via-[#833422] to-[#833422] text-white hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Send message"
                    >
                        {isSending ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <SendIcon />
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

