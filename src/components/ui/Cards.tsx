import React from "react";
import { FeatureCardProps, DashboardCardProps } from "@/components/types";
import Link from "next/link";
import {
    PersonalizedConversationsIcon,
    SmartModerationIcon,
    ActionableInsightsIcon,
} from "../icons";

export function FeatureCard({
    icon,
    title,
    description,
    className = "",
}: FeatureCardProps) {
    return (
        <div
            className={`p-4 rounded-3xl border border-border bg-card-bg space-y-3 shadow-modern-md hover:shadow-modern-lg transition-shadow duration-200 ${className}`}
        >
            <div className="flex justify-center">
                <div className="w-12 h-12 rounded-full border border-foreground/20 bg-foreground/10 flex items-center justify-center shadow-modern-sm">
                    {icon}
                </div>
            </div>
            <h3 className="text-heading3 font-bricolage text-foreground text-center font-bold">
                {title}
            </h3>
            <p className="text-body2 font-sf-pro text-foreground text-center font-semibold">
                {description}
            </p>
        </div>
    );
}

export function DashboardCard({
    id,
    title,
    description,
    avatar = "https://api.builder.io/api/v1/image/assets/TEMP/026ee58f5165999d206ca459948fd10634e658af?width=128",
    languages = ["English", "Hindi"],
    onStartConversation,
    className = "",
}: DashboardCardProps) {
    return (
        <article
            className={`rounded-3xl border border-border bg-card-bg p-4 flex flex-col gap-4 shadow-modern-md hover:shadow-modern-lg transition-shadow duration-200 ${className}`}
        >
            {/* Header row */}
            <div className="flex items-center gap-3">
                <img
                    src={avatar}
                    alt="Agent avatar"
                    className="w-12 h-12 rounded-full border border-border"
                />
                <h4 className="text-heading3 font-bricolage text-foreground font-bold">
                    {title}
                </h4>
            </div>

            <div className="h-px bg-border" />

            {/* Languages */}
            <div className="flex items-center gap-2 text-foreground font-sf-pro font-semibold">
                <span className="text-[14px]">🌐 {languages.join(", ")}</span>
            </div>

            {/* Description */}
            <p className="text-body2 font-sf-pro text-foreground line-clamp-4 font-semibold">
                {description}
            </p>

            {/* Footer controls */}
            <div className="flex items-center gap-2">
                <Link href="/chat">
                    <button
                        onClick={onStartConversation}
                        className="px-4 py-2 rounded-full text-[13px] text-background font-bold bg-foreground flex items-center gap-1.5 cursor-pointer shadow-modern-sm hover:shadow-modern-md transition-all duration-200"
                    >
                        📞 Start Conversation
                    </button>
                </Link>

                <div className="ml-auto flex items-center gap-1.5 bg-surface hover:bg-surface-hover rounded-lg min-h-[32px] px-2 py-1 border border-border cursor-pointer transition-colors duration-200">
                    <span className="text-sm text-foreground font-semibold">🇺🇸</span>
                    <span className="text-xs text-foreground font-semibold">▼</span>
                </div>
            </div>
        </article>
    );
}

// Feature card icons
export const FeatureIcons = {
    PersonalizedConversations: PersonalizedConversationsIcon,
    SmartModeration: SmartModerationIcon,
    ActionableInsights: ActionableInsightsIcon,
};
