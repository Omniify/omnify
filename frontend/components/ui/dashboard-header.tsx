import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, ChevronDown, Search } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b bg-white px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />

      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search apps, files, or anything..."
          className="h-10 rounded-xl border-transparent bg-secondary pl-9 shadow-none"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button className="relative rounded-full p-2 hover:bg-secondary">
          <Bell className="size-5" />
          <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] text-white">
            3
          </span>
        </button>

        <button className="flex items-center gap-3 rounded-xl p-1 hover:bg-secondary">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary font-medium text-primary-foreground">
            U
          </span>
          <span className="hidden text-left leading-tight sm:block">
            <span className="block text-sm font-medium">Uzwal Gaihre</span>
            <span className="block text-xs text-muted-foreground">
              uzwal@example.com
            </span>
          </span>
          <ChevronDown className="hidden size-4 sm:block" />
        </button>
      </div>
    </header>
  );
}
