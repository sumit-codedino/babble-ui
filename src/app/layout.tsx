import type { Metadata, Viewport } from "next";
import { Roboto, Bricolage_Grotesque } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/contexts/AuthContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import "./globals.css";

const roboto = Roboto({
    variable: "--font-roboto",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

const bricolage = Bricolage_Grotesque({
    variable: "--font-bricolage",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

export const metadata: Metadata = {
    title: "Vexa - AI Interview Assistant",
    description:
        "Turn surveys into real conversations - natural, unbiased, and smart. Helping you uncover insights that truly matter.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${roboto.variable} ${bricolage.variable} antialiased bg-background text-foreground`}
            >
                <AuthProvider>
                    <AuthGuard>{children}</AuthGuard>
                </AuthProvider>
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: "var(--card-bg)",
                            color: "var(--foreground)",
                            border: "1px solid var(--border-color)",
                            borderRadius: "16px",
                            fontSize: "14px",
                            fontFamily: "var(--font-sf-pro)",
                            fontWeight: "600",
                            boxShadow: "var(--shadow-md)",
                        },
                        error: {
                            style: {
                                background: "var(--card-bg)",
                                color: "#FF6B6B",
                                border: "1px solid #FF6B6B",
                                fontWeight: "600",
                            },
                        },
                        success: {
                            style: {
                                background: "var(--card-bg)",
                                color: "#51CF66",
                                border: "1px solid #51CF66",
                                fontWeight: "600",
                            },
                        },
                    }}
                />
            </body>
        </html>
    );
}
