"use client";

import React from "react";

interface SessionBasicInfoProps {
    sessionName: string;
    videoMandatory: string;
    onSessionNameChange: (value: string) => void;
    onVideoMandatoryChange: (value: string) => void;
}

export function SessionBasicInfo({
    sessionName,
    videoMandatory,
    onSessionNameChange,
    onVideoMandatoryChange,
}: SessionBasicInfoProps) {
    return (
        <>
            {/* Session Name */}
            <div className="flex flex-col gap-2">
                <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                    Session Name
                </label>
                <input
                    type="text"
                    placeholder="Enter Session Name"
                    value={sessionName}
                    onChange={(e) => onSessionNameChange(e.target.value)}
                    className="w-full px-4 py-3 border border-black rounded-[10px] font-bricolage text-base text-[#444] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                />
            </div>

            {/* Video Recording Mandatory */}
            <div className="flex flex-col gap-2">
                <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                    Video Recording Mandatory?
                </label>
                <div className="relative">
                    <select
                        value={videoMandatory}
                        onChange={(e) => onVideoMandatoryChange(e.target.value)}
                        className="w-full px-4 py-3 border border-black rounded-[10px] font-bricolage text-base text-[#444] appearance-none focus:outline-none focus:ring-2 focus:ring-[#E55B3B] cursor-pointer"
                    >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6 9L12 15L18 9"
                                stroke="#4B465C"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </>
    );
}
