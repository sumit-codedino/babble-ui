"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";

interface FilterDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onApplyFilters: (filters: FilterValues) => void;
}

export interface FilterValues {
    sessionName: string;
    dateRange: string;
    numberOfRespondents: string;
    listener: string;
    status: string;
}

export function FilterDialog({
    isOpen,
    onClose,
    onApplyFilters,
}: FilterDialogProps) {
    const [sessionName, setSessionName] = useState("");
    const [dateRange, setDateRange] = useState("");
    const [numberOfRespondents, setNumberOfRespondents] = useState("");
    const [listener, setListener] = useState("");
    const [status, setStatus] = useState("");

    const handleApplyFilters = () => {
        onApplyFilters({
            sessionName,
            dateRange,
            numberOfRespondents,
            listener,
            status,
        });
        onClose();
    };

    const handleReset = () => {
        setSessionName("");
        setDateRange("");
        setNumberOfRespondents("");
        setListener("");
        setStatus("");
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="w-full max-w-[608px] bg-[#FAFAF9] rounded-[30px] p-10 max-h-[90vh] overflow-y-auto">
                {/* Header with Close Button */}
                <div className="flex justify-between items-start mb-10">
                    <h2 className="font-bricolage font-semibold text-2xl leading-8 text-[#E55B3B]">
                        Filters
                    </h2>
                    <button
                        onClick={onClose}
                        className="hover:opacity-70 transition-opacity"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M18 6L6 18"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M6 6L18 18"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col gap-7">
                    {/* Session Name */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            Session Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter Session Name"
                            value={sessionName}
                            onChange={(e) => setSessionName(e.target.value)}
                            className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] placeholder:text-[#444] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                        />
                    </div>

                    {/* Date Range */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            Date Range
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Enter Session Name"
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                                className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] placeholder:text-[#444] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                            />
                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect
                                        x="4"
                                        y="5"
                                        width="16"
                                        height="16"
                                        rx="2"
                                        stroke="#4B465C"
                                        strokeWidth="1.75"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M16 3V7"
                                        stroke="#4B465C"
                                        strokeWidth="1.75"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M8 3V7"
                                        stroke="#4B465C"
                                        strokeWidth="1.75"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M4 11H20"
                                        stroke="#4B465C"
                                        strokeWidth="1.75"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <rect
                                        x="8"
                                        y="15"
                                        width="2"
                                        height="2"
                                        stroke="#4B465C"
                                        strokeWidth="1.75"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* No. of Respondents */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            No. of Respondents
                        </label>
                        <div className="relative">
                            <select
                                value={numberOfRespondents}
                                onChange={(e) =>
                                    setNumberOfRespondents(e.target.value)
                                }
                                className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] appearance-none focus:outline-none focus:ring-2 focus:ring-[#E55B3B] cursor-pointer"
                            >
                                <option value="">Enter Session Name</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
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

                    {/* Listener */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            Listener
                        </label>
                        <div className="relative">
                            <select
                                value={listener}
                                onChange={(e) => setListener(e.target.value)}
                                className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] appearance-none focus:outline-none focus:ring-2 focus:ring-[#E55B3B] cursor-pointer"
                            >
                                <option value="">Enter Session Name</option>
                                <option value="Vivek Tandel">
                                    Vivek Tandel
                                </option>
                                <option value="Sarang Tandel">
                                    Sarang Tandel
                                </option>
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

                    {/* Status */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            Status
                        </label>
                        <div className="relative">
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] appearance-none focus:outline-none focus:ring-2 focus:ring-[#E55B3B] cursor-pointer"
                            >
                                <option value="">Enter Session Name</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Completed">Completed</option>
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

                    {/* Filter Button */}
                    <button
                        onClick={handleApplyFilters}
                        className="w-full max-w-[280px] mx-auto py-4 rounded-[10px] bg-gradient-to-r from-[#38b566] to-[#833422] font-bricolage font-semibold text-xl leading-8 text-white hover:opacity-90 transition-opacity"
                    >
                        Filter
                    </button>
                </div>
            </div>
        </Modal>
    );
}
