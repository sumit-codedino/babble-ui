/**
 * DashboardHeader Component
 * Header for dashboard pages
 * Follows Single Responsibility Principle
 */

"use client";

import React from "react";
import { Logo, UserIcon } from "@/components/icons";
import { BaseHeader } from "./BaseHeader";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button";

interface DashboardHeaderProps {
  className?: string;
}

// Logout Icon Component
const LogoutIcon = ({ className = "" }: { className?: string }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M6 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V3.33333C2 2.97971 2.14048 2.64057 2.39052 2.39052C2.64057 2.14048 2.97971 2 3.33333 2H6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.6667 11.3333L14 8L10.6667 4.66667"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 8H6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function DashboardHeader({ className = "" }: DashboardHeaderProps) {
  const { userId, userType, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  // Get initials from userId for avatar
  const getInitials = (name: string) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <BaseHeader className={className}>
      <div className="flex items-center w-full justify-between">
        {/* Left: Brand */}
        <div className="flex items-center">
          <Logo size="md" />
        </div>

        {/* Right: User Info and Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* User Profile Card */}
          {userId && (
            <div className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card-bg border border-border hover:bg-surface hover:border-foreground/30 transition-all duration-200 shadow-modern-md hover:shadow-modern-lg">
              {/* Avatar Circle */}
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-foreground flex items-center justify-center text-background font-sf-pro font-bold text-xs shadow-modern-sm">
                {getInitials(userId)}
              </div>

              {/* User Info */}
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-sf-pro font-bold text-foreground truncate">
                  {userId}
                </span>
                <span className="text-xs font-sf-pro text-foreground capitalize font-semibold">
                  {userType || "User"}
                </span>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            icon={<LogoutIcon />}
            className="px-4 py-2 text-sm font-medium"
          >
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </BaseHeader>
  );
}
