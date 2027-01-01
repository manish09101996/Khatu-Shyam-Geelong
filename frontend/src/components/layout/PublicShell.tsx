"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import type { EventItem } from "@/lib/types";

export function PublicShell({
  children,
  events,
}: {
  children: React.ReactNode;
  events: EventItem[];
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter events={events} />
      <FloatingWhatsApp />
    </div>
  );
}
