"use client";

import React from "react";

interface AgentConfigProps {
    moderatorAgentId: string;
    agentName: string;
    firstMessage: string;
    systemInstructions: string;
    onModeratorAgentIdChange: (value: string) => void;
    onAgentNameChange: (value: string) => void;
    onFirstMessageChange: (value: string) => void;
    onSystemInstructionsChange: (value: string) => void;
}

export function AgentConfig({
    moderatorAgentId,
    agentName,
    firstMessage,
    systemInstructions,
    onModeratorAgentIdChange,
    onAgentNameChange,
    onFirstMessageChange,
    onSystemInstructionsChange,
}: AgentConfigProps) {
    return (
        <div className="w-full lg:w-[576px] flex flex-col gap-5 p-4 sm:p-6 rounded-3xl bg-[#EDEDED]">
            <h2 className="font-bricolage font-semibold text-lg leading-6 text-[#E55B3B]">
                Agent Config
            </h2>

            {/* Moderator Agent ID */}
            <div className="flex flex-col gap-2">
                <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                    Moderator Agent ID
                </label>
                <input
                    type="text"
                    placeholder="Enter Agent ID"
                    value={moderatorAgentId}
                    onChange={(e) => onModeratorAgentIdChange(e.target.value)}
                    className="w-full px-4 py-3 border border-black rounded-[10px] font-bricolage text-base text-[#444] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                />
            </div>

            {/* Agent Name */}
            <div className="flex flex-col gap-2">
                <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                    Agent Name
                </label>
                <input
                    type="text"
                    placeholder="Enter Agent Name"
                    value={agentName}
                    onChange={(e) => onAgentNameChange(e.target.value)}
                    className="w-full px-4 py-3 border border-black rounded-[10px] font-bricolage text-base text-[#444] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                />
            </div>

            {/* First Message */}
            <div className="flex flex-col gap-2">
                <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                    First Message
                </label>
                <input
                    type="text"
                    placeholder="Enter First Message"
                    value={firstMessage}
                    onChange={(e) => onFirstMessageChange(e.target.value)}
                    className="w-full px-4 py-3 border border-black rounded-[10px] font-bricolage text-base text-[#444] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                />
            </div>

            {/* System Instructions */}
            <div className="flex flex-col gap-2">
                <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                    System Instructions
                </label>
                <textarea
                    placeholder="Enter System Instructions"
                    value={systemInstructions}
                    onChange={(e) => onSystemInstructionsChange(e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 border border-black rounded-[10px] font-bricolage text-base text-[#444] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#E55B3B] resize-none"
                />
            </div>
        </div>
    );
}
