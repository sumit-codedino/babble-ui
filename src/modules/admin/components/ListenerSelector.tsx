"use client";

import React, { useState } from "react";

interface ListenerSelectorProps {
    listener: string;
    onAdd: (name: string) => void;
    onRemove: () => void;
}

export function ListenerSelector({
    listener,
    onAdd,
    onRemove,
}: ListenerSelectorProps) {
    const [inputValue, setInputValue] = useState("");

    const handleAdd = () => {
        if (inputValue.trim()) {
            onAdd(inputValue.trim());
            setInputValue("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <label className="px-2 font-bricolage font-semibold text-base leading-6 text-[#1E1E1E]">
                Select A Listener
            </label>
            <div className="w-full px-4 py-3 border border-black rounded-[10px] flex flex-col gap-2">
                <div className="flex justify-between items-center gap-4">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter listener name"
                        disabled={!!listener}
                        className="flex-1 font-roboto text-base text-[#444] placeholder:text-[#999] bg-transparent outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    <button
                        onClick={handleAdd}
                        disabled={!!listener || !inputValue.trim()}
                        className="px-4 py-2 rounded-[20px] bg-gradient-to-r from-[#38b566] to-[#833422] font-bricolage font-semibold text-xs leading-none text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        Add New
                    </button>
                </div>

                {/* Divider and chip - only show if there is a listener */}
                {listener && (
                    <>
                        <div className="h-px bg-[#102D4F]"></div>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(233,93,60,0.48)]">
                                <span className="font-roboto text-sm text-black">
                                    {listener}
                                </span>
                                <button
                                    onClick={onRemove}
                                    className="hover:opacity-70 transition-opacity cursor-pointer"
                                >
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M12 4L4 12"
                                            stroke="black"
                                            strokeWidth="1.75"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M4 4L12 12"
                                            stroke="black"
                                            strokeWidth="1.75"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
