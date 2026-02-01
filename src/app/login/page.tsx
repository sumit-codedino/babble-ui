"use client";

import { MainContent } from "@/components";
import { LoginForm, LoginHero } from "@/modules/auth/components";
import { LandingHeader } from "@/components/layout/headers";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingHeader />
      <main className="flex-1 bg-[#000000]">
        <MainContent>
          <div className="grid lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8 items-start">
            <LoginHero />
            <LoginForm />
          </div>
        </MainContent>
      </main>
    </div>
  );
}
