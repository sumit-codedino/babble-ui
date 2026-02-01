"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

interface AuthGuardProps {
  children: React.ReactNode;
}

// Define public routes that don't require authentication
const PUBLIC_ROUTES = ["/", "/login", "/contact", "/demo"];

// Define user-type specific routes
const ADMIN_ROUTES = ["/admin"];
const PARTICIPANT_ROUTES = ["/participant"];
const LISTENER_ROUTES = ["/listener"];

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading, userType } = useAuth();

  useEffect(() => {
    if (isLoading) {
      return; // Still checking authentication status
    }

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
    const isAdminRoute = pathname.startsWith("/admin");
    const isParticipantRoute =
      pathname.startsWith("/participant") || pathname.includes("/participant");
    const isListenerRoute =
      pathname.startsWith("/listener") || pathname.includes("/listener");

    // Allow home page to be accessible without authentication
    if (pathname === "/") {
      // Home page is public, no redirect needed
      return;
    }

    if (!isAuthenticated && !isPublicRoute) {
      // User needs to be authenticated but isn't, and they're not on a public route
      router.push("/login");
      return;
    }

    if (isAuthenticated && isPublicRoute && pathname !== "/") {
      // User is authenticated but trying to access a public route (like login)
      // Redirect based on userType
      if (userType === "admin") {
        router.push("/admin");
      } else if (userType === "participant") {
        router.push("/participant");
      } else if (userType === "listener") {
        router.push("/listener");
      } else {
        router.push("/");
      }
      return;
    }

    // Check userType-specific route access
    if (isAuthenticated && userType) {
      if (isAdminRoute && userType !== "admin") {
        // Non-admin trying to access admin routes
        if (userType === "participant") {
          router.push("/participant");
        } else if (userType === "listener") {
          router.push("/listener");
        } else {
          router.push("/");
        }
        return;
      }

      if (
        isParticipantRoute &&
        userType !== "participant" &&
        !pathname.includes("/room/")
      ) {
        // Non-participant trying to access participant routes (except room routes)
        if (userType === "admin") {
          router.push("/admin");
        } else if (userType === "listener") {
          router.push("/listener");
        } else {
          router.push("/");
        }
        return;
      }

      if (
        isListenerRoute &&
        userType !== "listener" &&
        !pathname.includes("/room/")
      ) {
        // Non-listener trying to access listener routes (except room routes)
        if (userType === "admin") {
          router.push("/admin");
        } else if (userType === "participant") {
          router.push("/participant");
        } else {
          router.push("/");
        }
        return;
      }
    }
  }, [isAuthenticated, isLoading, pathname, router, userType]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3EEE9]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#38b566] mx-auto mb-4"></div>
          <p className="font-sf-pro text-[#776F69]">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children if redirect conditions are met to prevent flash
  if (!isAuthenticated && !PUBLIC_ROUTES.includes(pathname)) {
    return null; // Will redirect to login
  }

  if (isAuthenticated && PUBLIC_ROUTES.includes(pathname) && pathname !== "/") {
    return null; // Will redirect based on user type
  }

  return <>{children}</>;
}
