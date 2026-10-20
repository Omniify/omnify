import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Search } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b-2 border-slate-100 bg-white px-4 md:px-4">
      {/*This is for mobile side open and close buton */}
      <SidebarTrigger className="md:hidden" />{" "}
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search apps, files, or anything..."
          className="h-8 rounded-[8px]  placeholder:font-sans  font-sans text-[10px] text-muted-foreground bg-slate-100 pl-9  border border-slate-200   focus-visible:ring-0 shadow-none"
        />
      </div>
      <div className="ml-auto flex items-center gap-4">
        {/* <button className="relative rounded-full p-2 hover:bg-secondary">
          <Bell className="size-5" />
          <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] text-white">
            3
          </span>
        </button> */}

        <button className="flex items-center gap-2   px-1.5 py-0.5 ">
          <span className="flex size-6.5 items-center  text-[12px] justify-center rounded-full bg-primary font-sans font-medium text-primary-foreground">
            U
          </span>
          <span className="hidden text-left leading-tight sm:block">
            <span className="block text-[14px] font-medium font-sans">
              Uzwal Gaihre
            </span>
            <span className="block text-[12px] text-neutral-600 font-sans">
              uzwal@example.com
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}
