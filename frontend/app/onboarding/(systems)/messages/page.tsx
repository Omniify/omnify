import { MessageSquareText, Search } from "lucide-react";

export default function Page() {
  return (
    <div className="flex w-full h-full font-sans">
      <div className="w-3/7 h-full border p-4">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-xl">Messages</h1>
          <div className="flex items-center gap-2 h-8 text-[12px] bg-primary p-2 rounded-[8px] text-white font-semibold"><MessageSquareText size={14} /><button>New Message</button></div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center font-sans">
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="search"
                placeholder="Search conversations..."
                className="w-full rounded-[9px] border border-neutral-200 bg-neutral-50 py-1.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
        </div>
      </div>
      <div className="w-4/7 h-full bg-purple-500"></div>
    </div>
  );
}
