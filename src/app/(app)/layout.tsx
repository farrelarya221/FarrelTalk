import React from "react";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/layout/AppShell";

export default async function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  return (
    <AppShell
      initialLangCode={user?.activeLangCode ?? "ko"}
      isServerGuest={!user}
    >
      {children}
    </AppShell>
  );
}
