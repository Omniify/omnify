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
  items: {
    title: string;
    url: string;
    icon?: React.ReactNode;
  }[];
}) {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu className=" mt-2 flex gap-3">
          {items.map((item) => {
            const isActive = pathname === item.url;

            return (
              <SidebarMenuItem key={item.title} className="">
                <SidebarMenuButton
                  className={`${isActive ? " cursor-pointer  bg-emerald-500 rounded border-emerald-400 text-white  duration-300 ease-in-out transition-all hover:bg-emerald-300 hover:border-emerald-300 hover:text-white/80" : "text-neutral-700  cursor-pointer"}`}
                >
                  <Link
                    href={item.url}
                    className=" cursor-pointer flex items-center gap-2 w-full"
                  >
                    {item.icon}
                    <span className="font-sans font-semibold text-[14px]">
                      {item.title}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
