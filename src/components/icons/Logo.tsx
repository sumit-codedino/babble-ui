import React from "react";
import Image from "next/image";
import { LogoProps } from "@/components/types";

const LOGO_URL = "/logo.png";

export function Logo({ size = "md", className = "" }: LogoProps) {
    return (
        <div className={`flex items-center ${className}`}>
            <Image
                src={LOGO_URL}
                alt="Vexa Logo"
                width={190}
                height={56}
                className="w-[110px] h-auto md:w-[140px]"
                priority
            />
        </div>
    );
}
