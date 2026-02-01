import React from "react";
import { Modal } from "./Modal";

interface EndConversationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export function EndConversationModal({
    isOpen,
    onClose,
    onConfirm,
}: EndConversationModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            className="w-full max-w-[428px] mx-4"
        >
            <div className="bg-card-bg rounded-[24px] border-2 border-foreground shadow-modern-xl overflow-hidden">
                {/* Header */}
                <div className="flex justify-center items-center px-4 pt-6 pb-0">
                    <h2 className="text-foreground text-center font-['SF_Pro_Rounded'] text-[20px] font-bold leading-[24px]">
                        End Conversation
                    </h2>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center items-center gap-8 px-8 py-8">
                    {/* Question text */}
                    <p className="text-foreground text-center font-['SF_Pro_Rounded'] text-[16px] font-semibold leading-[24px]">
                        Are your sure you want to end conversation ?
                    </p>

                    {/* Buttons */}
                    <div className="flex justify-center items-center gap-4 w-full">
                        {/* Cancel Button */}
                        <button
                            onClick={onClose}
                            className="flex-1 flex justify-center items-center px-6 py-[18px] rounded-[36px] bg-surface border-2 border-foreground text-foreground font-['SF_Pro_Rounded'] text-[16px] font-bold leading-[20px] transition-all hover:bg-surface-hover cursor-pointer shadow-modern-sm"
                        >
                            Cancel
                        </button>

                        {/* End Now Button */}
                        <button
                            onClick={onConfirm}
                            className="flex-1 flex justify-center items-center px-6 py-[18px] rounded-[36px] bg-foreground text-background font-['SF_Pro_Rounded'] text-[16px] font-bold leading-[20px] transition-all hover:bg-primary-hover cursor-pointer shadow-modern-md"
                        >
                            End Call
                        </button>
                    </div>
                </div>
            </div>
        </Modal>
    );
}
