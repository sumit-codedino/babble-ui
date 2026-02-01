"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";

interface AddRespondentDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (respondentId: string, password: string) => void;
}

export function AddRespondentDialog({
    isOpen,
    onClose,
    onAdd,
}: AddRespondentDialogProps) {
    const [respondentId, setRespondentId] = useState("");
    const [password, setPassword] = useState("");

    const handleAdd = () => {
        if (respondentId.trim() && password.trim()) {
            onAdd(respondentId.trim(), password.trim());
            setRespondentId("");
            setPassword("");
            onClose();
        }
    };

    const handleClose = () => {
        setRespondentId("");
        setPassword("");
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose}>
            <div className="w-full max-w-[608px] bg-[#FAFAF9] rounded-[30px] p-10">
                {/* Header with Close Button */}
                <div className="flex justify-between items-start mb-6">
                    <h2 className="font-bricolage font-semibold text-2xl leading-8 text-[#E55B3B]">
                        Add Respondent
                    </h2>
                    <button
                        onClick={handleClose}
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
                    {/* Respondent ID */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            Respondent ID
                        </label>
                        <input
                            type="text"
                            placeholder="Enter Respondent ID"
                            value={respondentId}
                            onChange={(e) => setRespondentId(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleAdd();
                                }
                            }}
                            className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] placeholder:text-[#444] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                        />
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-2.5">
                        <label className="px-2 font-bricolage font-semibold text-xl leading-8 text-[#1E1E1E]">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleAdd();
                                }
                            }}
                            className="w-full px-5 py-4 border border-black rounded-[10px] font-bricolage text-xl text-[#444] placeholder:text-[#444] focus:outline-none focus:ring-2 focus:ring-[#E55B3B]"
                        />
                    </div>

                    {/* Add Button */}
                    <button
                        onClick={handleAdd}
                        disabled={!respondentId.trim() || !password.trim()}
                        className="w-full max-w-[280px] mx-auto py-3 rounded-[10px] bg-gradient-to-r from-[#38b566] to-[#833422] font-bricolage font-semibold text-xl leading-8 text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Add
                    </button>
                </div>
            </div>
        </Modal>
    );
}
