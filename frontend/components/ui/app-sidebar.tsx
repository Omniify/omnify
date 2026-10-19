import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  CalendarDays,
  FileText,
  Folder,
  House,
  LayoutGrid,
  MessageCircle,
  Settings,
} from "lucide-react";
import { SidebarNavLinks } from "./sidebarlinks";

// function OmnifyLogo({ size = 40 }: { size?: number }) {
//   return (
//     <span
//       style={{ width: size, height: size }}
//       className="flex shrink-0 items-center justify-center rounded-full bg-primary"
//     >
//       <span
//         style={{ width: size * 0.42, height: size * 0.42 }}
//         className="rounded-full bg-sidebar"
//       />
//     </span>
//   );
// }

const navlinks = [
  { title: "Home", url: "/onboarding", icon: <House size={10} /> },
  { title: "Apps", url: "/onboarding/apps", icon: <LayoutGrid size={10} /> },
  {
    title: "Messages",
    url: "/onboarding/message",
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
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="px-3 pt-3">
        <div className="flex items-center gap-3">
          {/* <OmnifyLogo /> */}
          <span className="text-[24px]  font-sans font-semibold tracking-tight text-primary group-data-[collapsible=icon]:hidden">
            Omnify
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarNavLinks items={navlinks} />
      </SidebarContent>
      {/*Footer of Sidebar */}
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-b from-[#ddf5e7] to-[#e6f8ec] p-4 pb-10">
          <div className="mb-3 flex items-center gap-2">
            {/* <OmnifyLogo size={28} /> */}
            <span className="font-medium text-primary">Omnify</span>
          </div>
          <p className="text-[14px] font-medium font-sans text-neutral-900">
            Your apps. One place.
          </p>
          <p className="mt-2 text-[12px] font-sans leading-relaxed text-neutral-700">
            Connect, manage and work smarter all in one dashboard.
          </p>

          {/* decorative wave */}
          <svg
            viewBox="0 0 240 48"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-12 w-full text-emerald-800/70"
            aria-hidden
          >
            <path
              d="M0 30 C40 5, 80 45, 130 25 S210 10, 240 28 V48 H0 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
