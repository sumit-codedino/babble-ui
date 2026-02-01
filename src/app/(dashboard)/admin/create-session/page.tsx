"use client";

import React, { useState } from "react";
import { PageHeader, CreateSessionForm } from "@/modules/admin/components";

export default function CreateSessionPage() {
    const [sessionName, setSessionName] = useState("");
    const [respondents, setRespondents] = useState<string[]>([]);
    const [listener, setListener] = useState("");
    const [videoMandatory, setVideoMandatory] = useState("Yes");
    const [moderatorAgentId, setModeratorAgentId] = useState("");
    const [agentName, setAgentName] = useState("");
    const [firstMessage, setFirstMessage] = useState("");
    const [systemInstructions, setSystemInstructions] = useState("");

    const handleAddRespondent = (name: string) => {
        if (respondents.length < 3 && name.trim()) {
            setRespondents([...respondents, name.trim()]);
        }
    };

    const handleAddListener = (name: string) => {
        if (name.trim()) {
            setListener(name.trim());
        }
    };

    const handleRemoveListener = () => {
        setListener("");
    };

    const handleSave = () => {
        // TODO: Implement save functionality
        console.log("Saving session:", {
            sessionName,
            respondents,
            listener,
            videoMandatory,
            moderatorAgentId,
            agentName,
            firstMessage,
            systemInstructions,
        });
    };

    return (
        <div className="">
            <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col gap-8">
                    <PageHeader
                        title="Add Session Details"
                        titleColor="text-[#E55B3B]"
                    />

                    <CreateSessionForm
                        sessionName={sessionName}
                        respondents={respondents}
                        listener={listener}
                        videoMandatory={videoMandatory}
                        moderatorAgentId={moderatorAgentId}
                        agentName={agentName}
                        firstMessage={firstMessage}
                        systemInstructions={systemInstructions}
                        onSessionNameChange={setSessionName}
                        onRespondentsChange={setRespondents}
                        onListenerChange={setListener}
                        onVideoMandatoryChange={setVideoMandatory}
                        onModeratorAgentIdChange={setModeratorAgentId}
                        onAgentNameChange={setAgentName}
                        onFirstMessageChange={setFirstMessage}
                        onSystemInstructionsChange={setSystemInstructions}
                        onAddRespondent={handleAddRespondent}
                        onAddListener={handleAddListener}
                        onRemoveListener={handleRemoveListener}
                    />

                    {/* Save Button - After Content, Right Aligned */}
                    <div className="flex justify-end mt-4">
                        <button
                            onClick={handleSave}
                            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#38b566] via-[#833422] to-[#833422] text-white font-bricolage font-semibold text-base hover:opacity-90 transition-opacity cursor-pointer shadow-lg"
                        >
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
