"use client";

import React from "react";
import { SessionBasicInfo } from "./SessionBasicInfo";
import { RespondentSelector } from "./RespondentSelector";
import { ListenerSelector } from "./ListenerSelector";
import { AgentConfig } from "./AgentConfig";

interface CreateSessionFormProps {
    sessionName: string;
    respondents: string[];
    listener: string;
    videoMandatory: string;
    moderatorAgentId: string;
    agentName: string;
    firstMessage: string;
    systemInstructions: string;
    onSessionNameChange: (value: string) => void;
    onRespondentsChange: (respondents: string[]) => void;
    onListenerChange: (value: string) => void;
    onVideoMandatoryChange: (value: string) => void;
    onModeratorAgentIdChange: (value: string) => void;
    onAgentNameChange: (value: string) => void;
    onFirstMessageChange: (value: string) => void;
    onSystemInstructionsChange: (value: string) => void;
    onAddRespondent: (name: string) => void;
    onAddListener: (name: string) => void;
    onRemoveListener: () => void;
}

export function CreateSessionForm({
    sessionName,
    respondents,
    listener,
    videoMandatory,
    moderatorAgentId,
    agentName,
    firstMessage,
    systemInstructions,
    onSessionNameChange,
    onRespondentsChange,
    onListenerChange,
    onVideoMandatoryChange,
    onModeratorAgentIdChange,
    onAgentNameChange,
    onFirstMessageChange,
    onSystemInstructionsChange,
    onAddRespondent,
    onAddListener,
    onRemoveListener,
}: CreateSessionFormProps) {
    const handleRemoveRespondent = (index: number) => {
        onRespondentsChange(respondents.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column */}
            <div className="flex-1 flex flex-col gap-7">
                <SessionBasicInfo
                    sessionName={sessionName}
                    videoMandatory={videoMandatory}
                    onSessionNameChange={onSessionNameChange}
                    onVideoMandatoryChange={onVideoMandatoryChange}
                />

                <RespondentSelector
                    respondents={respondents}
                    onAdd={onAddRespondent}
                    onRemove={handleRemoveRespondent}
                />

                <ListenerSelector 
                    listener={listener} 
                    onAdd={onAddListener} 
                    onRemove={onRemoveListener}
                />
            </div>

            {/* Right Column - Agent Config */}
            <AgentConfig
                moderatorAgentId={moderatorAgentId}
                agentName={agentName}
                firstMessage={firstMessage}
                systemInstructions={systemInstructions}
                onModeratorAgentIdChange={onModeratorAgentIdChange}
                onAgentNameChange={onAgentNameChange}
                onFirstMessageChange={onFirstMessageChange}
                onSystemInstructionsChange={onSystemInstructionsChange}
            />
        </div>
    );
}
