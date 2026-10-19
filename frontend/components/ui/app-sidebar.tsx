import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { LayoutGridCircles, MessageCircle, Settings } from "lucide-react";
import Link from "next/link";
import { SidebarNavLinks } from "./sidebarlinks";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // This is sidebar links

  const SideLinks = {
    navlinks: [
      {
        title: "Apps",
        url: "/onboarding/apps",
        icon: <LayoutGridCircles />,
      },
      {
        title: "Message",
        url: "/onboarding/message",
        icon: <MessageCircle />,
      },

      {
        title: "Settings",
        url: "/onboarding/settings",
        icon: <Settings />,
      },
    ],
  };
  return (
    <Sidebar collapsible="icon" {...props} className="p-0 border ">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/onboarding" />}
              className="data-[slot=sidebar-menu-button]:!p-1.5 hover:bg-transparent hover:text-inherit active:bg-transparent active:text-inherit"
            >
              <h1 className="font-sans text-[18px] font-semibold">
                Omni<span className="text-primary">Fy</span>
              </h1>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarNavLinks items={SideLinks.navlinks} />
      </SidebarContent>
    </Sidebar>
  );
}
