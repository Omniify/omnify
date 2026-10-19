import { AppSidebar } from "@/components/ui/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { RightPanel } from "@/components/ui/right-plane";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />

      {/* Fixed-height column: nothing here can grow past the screen */}
      <div className="flex h-svh min-w-0 flex-1 flex-col overflow-hidden">
        {/* Header: never scrolls */}
        <DashboardHeader />

        <div className="flex min-h-0 flex-1">
          {/* Middle: the ONLY scrolling area */}
          <main className="no-scrollbar min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
            {children}
          </main>
          <RightPanel />
        </div>
      </div>
    </SidebarProvider>
  );
}
