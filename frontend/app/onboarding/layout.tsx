"use client";
import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { RightPanel } from "@/components/ui/right-plane";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (usePathname() === "/onboarding/messages") return children;
  return (
    <SidebarProvider
      style={{ "--sidebar-width-icon": "4rem" } as React.CSSProperties}
    >
      <AppSidebar />

      <div className="flex h-svh min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardHeader />

        <div className="flex min-h-0 flex-1">
          <main className="no-scrollbar min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
            {children}
          </main>
          <aside className="no-scrollbar hidden w-80 shrink-0 overflow-y-auto border-l border-slate-200  p-2 xl:block">
            <RightPanel />
          </aside>
        </div>
      </div>
    </SidebarProvider>
  );
}
