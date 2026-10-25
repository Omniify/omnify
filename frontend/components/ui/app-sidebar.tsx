"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  CalendarDays,
  FileText,
  House,
  LayoutGrid,
  Mail,
  MessageCircle,
  Settings,
} from "lucide-react";
import { SidebarNavLinks } from "./sidebar-links";
import { OmnifyLogo } from "./omnify-logo";

const navlinks = [
  { title: "Home", url: "/onboarding", icon: <House size={10} /> },
  { title: "Apps", url: "/onboarding/apps", icon: <LayoutGrid size={10} /> },
  {
    title: "Gmail",
    url: "/onboarding/gmail",
    icon: <Mail size={10} />,
  },
  {
    title: "Messages",
    url: "/onboarding/messages",
    icon: <MessageCircle size={10} />,
  },
  {
    title: "Calendar",
    url: "/onboarding/calendar",
    icon: <CalendarDays size={10} />,
  },
  { title: "Notes", url: "/onboarding/notes", icon: <FileText size={10} /> },
  {
    title: "Settings",
    url: "/onboarding/settings",
    icon: <Settings size={10} />,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { toggleSidebar } = useSidebar();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="px-3 pt-3">
        <div className="flex items-center gap-3">
          <OmnifyLogo size={32} />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarNavLinks items={navlinks} />
      </SidebarContent>

      <SidebarFooter className="p-2">
        <button
          onClick={toggleSidebar}
          className="flex items-center  justify-between cursor-pointer rounded-[10px]  px-2 py-1 hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center"
        >
          <p className="text-[14px] font-sans  font-medium group-data-[collapsible=icon]:hidden">
            Omnify
          </p>
          <SidebarTrigger className="pointer-events-none" />
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
