"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarNavLinks({
  items,
}: {
  items: { title: string; url: string; icon: React.ReactNode }[];
}) {
  const pathname = usePathname();

  return (
    <SidebarGroup className="px-3 pt-2">
      <SidebarGroupContent>
        <SidebarMenu className="gap-2">
          {items.map((item) => {
            // "/onboarding" is the Home route, so match it exactly
            const isActive =
              item.url === "/onboarding"
                ? pathname === item.url
                : pathname.startsWith(item.url);

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  isActive={isActive}
                  tooltip={item.title}
                  render={<Link href={item.url} />}
                  className="h-10 gap-3 rounded-xl px-2 text-[15px] font-medium text-sidebar-foreground transition-colors duration-200 hover:bg-sidebar-accent/60 data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground"
                >
                  <span
                    className={
                      isActive
                        ? "flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-sidebar-primary text-sidebar-primary-foreground"
                        : "flex size-6 shrink-0 items-center justify-center text-neutral-800"
                    }
                  >
                    {item.icon}
                  </span>
                  <span className="font-sans text-[14px]">{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
