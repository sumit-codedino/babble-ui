/**
 * LandingHeader Component
 * Header for landing pages
 * Follows Single Responsibility Principle
 */

import React from "react";
import Link from "next/link";
import { Logo, ContactIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { BaseHeader } from "./BaseHeader";
import { usePathname } from "next/navigation";

interface LandingHeaderProps {
    className?: string;
}

export function LandingHeader({ className = "" }: LandingHeaderProps) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/login";
    return (
        <BaseHeader className={className}>
            <Link href="/">
                <Logo size="md" />
            </Link>
            <div className="flex items-center gap-3">
                {!isLoginPage && (
                    <Link href="/login">
                        <Button
                            variant="primary"
                            className="!px-3 !py-2 md:!px-4 md:!py-2"
                        >
                            Login
                        </Button>
                    </Link>
                )}
                <Link href="/contact">
                    <Button
                        variant="primary"
                        icon={
                            <ContactIcon
                                stroke="#000000"
                                className="w-4 h-4 md:w-6 md:h-6"
                            />
                        }
                        className="!px-3 !py-2 md:!px-4 md:!py-2"
                    >
                        Contact us
                    </Button>
                </Link>
            </div>
        </BaseHeader>
    );
}
