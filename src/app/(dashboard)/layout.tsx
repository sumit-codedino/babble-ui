"use client";

import { usePathname } from "next/navigation";
import { DashboardHeader, LandingHeader } from "@/components/layout/headers";
import { MainContent } from "@/components";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isContactPage = pathname === "/contact";
  const isDemoPage = pathname === "/demo";
  const isFullHeightPage =
    pathname === "/chat" || pathname.startsWith("/room/");

  return (
    <div className="min-h-screen flex flex-col">
      {isHomePage || isContactPage || isDemoPage ? (
        <LandingHeader />
      ) : (
        <DashboardHeader />
      )}
      <main className="flex-1 bg-[#000000]">
        {isFullHeightPage ? (
          <div className="h-full w-full py-4 sm:py-6 px-4 sm:px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto h-full">{children}</div>
          </div>
        ) : (
          <MainContent>{children}</MainContent>
        )}
      </main>
    </div>
  );
}
