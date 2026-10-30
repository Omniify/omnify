"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Book,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Files,
  Link2,
  Link2Icon,
  Mail,
  MessageCircle,
  Notebook,
  Plus,
  Search,
  Settings2,
  Unplug,
  X,
} from "lucide-react";

type AppItem = {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  color: string;
  icon: typeof Mail;
};

type Activity = {
  id: number;
  app: string;
  action: string;
  time: string;
  connected: boolean;
};

const initialApps: AppItem[] = [
  {
    id: "gmail",
    name: "Gmail",
    description: "Access and manage your emails directly from Omnify.",
    connected: true,
    color: "bg-red-50 text-red-600",
    icon: Mail,
  },
  {
    id: "calendar",
    name: "Google Calendar",
    description: "Keep your events and schedule organized in one place.",
    connected: true,
    color: "bg-blue-50 text-blue-600",
    icon: CalendarDays,
  },
  {
    id: "drive",
    name: "Google Drive",
    description: "Access your files and documents whenever you need them.",
    connected: true,
    color: "bg-emerald-50 text-emerald-600",
    icon: Cloud,
  },
  {
    id: "message",
    name: "Message",
    description: "Bring your team conversations into your workflow.",
    connected: false,
    color: "bg-purple-50 text-purple-600",
    icon: MessageCircle,
  },
  {
    id: "notion",
    name: "Notion",
    description: "Organize your notes, projects, and team knowledge.",
    connected: false,
    color: "bg-neutral-100 text-neutral-800",
    icon: Link2Icon,
  },
  {
    id: "upload file",
    name: "Upload File",
    description: "Keep your all documents safe, secured and encrypted in one place.",
    connected: true,
    color: "bg-blue-50 text-blue-600",
    icon: Files,
  },
  {
    id: "create event",
    name: "Create Event",
    description: "Keep your events and schedule organized in one place.",
    connected: true,
    color: "bg-blue-50 text-blue-600",
    icon: Book,
  },
  {
    id: "notes",
    name: "Notes",
    description: "Keep your events and schedule organized in one place.",
    connected: true,
    color: "bg-blue-50 text-blue-600",
    icon: Notebook,
  },
];

const initialActivities: Activity[] = [
  {
    id: 1,
    app: "Gmail",
    action: "was connected to your workspace",
    time: "10 minutes ago",
    connected: true,
  },
  {
    id: 2,
    app: "Google Calendar",
    action: "was connected to your workspace",
    time: "1 hour ago",
    connected: true,
  },
  {
    id: 3,
    app: "Google Drive",
    action: "was connected to your workspace",
    time: "Yesterday",
    connected: true,
  },
];

export default function Page() {
  const [apps, setApps] = useState<AppItem[]>(initialApps);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "connected">("all");
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [notice, setNotice] = useState("");
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  // Keep a separate history so clearing the recent list doesn't erase past records.
  
  const [activityHistory, setActivityHistory] =
    useState<Activity[]>(initialActivities);
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const INITIAL_ACTIVITY_COUNT = 5;

  const connectedCount = apps.filter((app) => app.connected).length;

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const matchesSearch =
        app.name.toLowerCase().includes(search.toLowerCase()) ||
        app.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "all" || app.connected;

      return matchesSearch && matchesFilter;
    });
  }, [apps, search, filter]);

  const toggleConnection = (id: string) => {
    const app = apps.find((item) => item.id === id);

    if (!app) return;

    const isConnecting = !app.connected;

    setApps((current) =>
      current.map((item) =>
        item.id === id ? { ...item, connected: isConnecting } : item,
      ),
    );

    const newActivity: Activity = {
      id: activities.length + 1,
      app: app.name,
      action: isConnecting
        ? "was connected to your workspace"
        : "was disconnected from your workspace",
      time: "Just now",
      connected: isConnecting,
    };

    setActivities((current) => [newActivity, ...current]);
    setActivityHistory((current) => [newActivity, ...current]);

    setNotice(
      isConnecting
        ? `${app.name} connected in the dashboard demo.`
        : `${app.name} disconnected successfully.`,
    );

    setShowConnectModal(false);
  };

  return (
    <main>
      <div className="mx-auto max-w-[1600px] space-y-6 font-sans">
        {/* Dashboard Header */}
        <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 p-5 shadow-sm sm:p-8">
          {/* Background Glow */}
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-3">
              {/* Workspace Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Your workspace
              </div>

              {/* Greeting */}
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
                Good morning, Sir! 👋
              </h1>

              {/* Description */}
              <p className="max-w-lg text-sm leading-6 text-neutral-600 sm:text-base">
                Everything you need, all in one place. Connect your favorite
                apps and simplify your workflow.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-primary/15 border border-primary/20 text-primary">
              <Link2 size={18} />
            </div>
            <div>
              <p className="text-[16px] text-neutral-500">Total apps</p>
              <span className="text-[18px] font-bold">{apps.length}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-primary/15 border border-primary/20 text-primary">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <p className="text-[16px] text-neutral-500">Connected apps</p>
              <span className="text-[18px] font-bold">{connectedCount}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-amber-100 bg-amber-50 text-amber-600">
              <Unplug size={18} />
            </div>
            <div>
              <p className="text-[16px] text-neutral-500">
                Available to connect
              </p>
              <span className="text-[18px] font-bold">
                {apps.length - connectedCount}
              </span>
            </div>
          </div>
        </section>

        {/* Connected Apps */}
        <section className="rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                Connected Apps
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Manage your integrations and connect new tools.
              </p>
            </div>

            <button
              onClick={() => setShowConnectModal(true)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-[10px] bg-primary px-3 py-1.5 text-[12px] font-medium cursor-pointer text-primary-foreground transition hover:opacity-90 sm:w-fit"
            >
              Connect App
              <Plus size={15} />
            </button>
          </div>

          {/* Search and Filters */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1 ">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your apps..."
                className="min-w-md rounded-[9px] border border-neutral-200 bg-neutral-50 py-1.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div className="flex gap-1.5 rounded-[10px]  border border-neutral-200 bg-neutral-100 p-1">
              <button
                onClick={() => setFilter("all")}
                className={`flex-1  rounded-[7px] px-2 py-1 text-[12px] font-medium transition cursor-pointer sm:flex-none ${
                  filter === "all"
                    ? "bg-white/80 text-neutral-900   border border-white/90"
                    : "text-neutral-500 hover:text-neutral-900  "
                }`}
              >
                All apps
              </button>

              <button
                onClick={() => setFilter("connected")}
                className={`flex-1  rounded-[7px]  px-2 py-1 text-[12px] font-medium cursor-pointer transition sm:flex-none ${
                  filter === "connected"
                    ? "bg-white/80 text-neutral-900    border border-white/90"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Connected
              </button>
            </div>
          </div>

          {/* Notification */}
          {notice && (
            <div
              role="status"
              className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm text-primary"
            >
              <span>{notice}</span>
              <button
                onClick={() => setNotice("")}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-md p-0.5 hover:bg-primary/10"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* App Cards */}
          <div className="mt-6 grid   grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {filteredApps.map((app) => {
              const Icon = app.icon;

              return (
                <article
                  key={app.id}
                  className="group flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-all duration-300   hover:bg-neutral-50 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${app.color}`}
                    >
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        app.connected
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          app.connected ? "bg-emerald-500" : "bg-neutral-400"
                        }`}
                      />
                      {app.connected ? "Connected" : "Not connected"}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold">{app.name}</h3>

                  <p className="mt-2 min-h-15 text-sm leading-5 text-neutral-500">
                    {app.description}
                  </p>

                  <div className="mt- flex items-center gap-2 border-t border-neutral-100 pt-4">
                    {app.connected ? (
                      <>
                        <Link
                          href="/onboarding/messages"
                          className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-[10px] bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary   hover:bg-primary ease-in-out duration-300 transition-all hover:text-white"
                        >
                          Continue
                          <ArrowRight size={15} />
                        </Link>

                        <button
                          onClick={() => toggleConnection(app.id)}
                          aria-label={`Disconnect ${app.name}`}
                          title="Disconnect app"
                          className="inline-flex items-center justify-center cursor-pointer rounded-[12px] border border-neutral-200 p-2 text-neutral-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          <Unplug size={15} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => toggleConnection(app.id)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border  cursor-pointer border-neutral-200 px-3 py-1.5 text-sm font-medium transition hover:border-primary hover:bg-primary/5 hover:text-primary"
                      >
                        Connect app
                        <ArrowUpRight size={15} className="ml-auto" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Empty Search State */}
          {filteredApps.length === 0 && (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400">
                <Search size={25} />
              </div>

              <h3 className="mt-4 font-semibold">No apps found</h3>

              <p className="mt-1 text-sm text-neutral-500">
                Try another search or change your filter.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="mt-4 text-sm font-semibold text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* Recent Activity */}
        <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8 font-sans">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Keep track of what&apos;s happening in your workspace.
              </p>
            </div>

            {/* Actions in the upper-right corner */}
            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <button
                onClick={() => setActivities([])}
                disabled={activities.length === 0}
                className="rounded-2xl border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear Activity
              </button>

              {/* <button
                onClick={() => setShowHistoryModal(true)}
                className="rounded-xl border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-600 transition hover:bg-neutral-50"
              >
                Show History
              </button> */}

              <div className="flex w-fit items-center gap-2 rounded-full bg-primary/5 px-3 py-2 text-xs font-medium text-primary">
                <Clock size={15} />
                Latest updates
              </div>
            </div>
          </div>

          <div className="mt-6 divide-y divide-neutral-100">
            {activities.length > 0 ? (
              (showAllActivities
                ? activities
                : activities.slice(0, INITIAL_ACTIVITY_COUNT)
              ).map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4"
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border border-emerald-100 ${
                      activity.connected
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {activity.connected ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Unplug size={16} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-6 text-neutral-700">
                      <span className="font-semibold text-primary">
                        {activity.app}
                      </span>{" "}
                      {activity.action}
                    </p>
                    <p className="mt-1 text-xs text-neutral-400">
                      {activity.time}
                    </p>
                  </div>

                  <span
                    className={`hidden shrink-0 rounded-full px-2.5 py-1 text-xs font-medium sm:inline-flex ${
                      activity.connected
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {activity.connected ? "Connected" : "Disconnected"}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-10 text-center">
                <Clock size={28} className="mx-auto text-neutral-300" />
                <p className="mt-3 text-sm font-semibold text-neutral-700">
                  No recent activity
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Your app activity will appear here.
                </p>
              </div>
            )}
          </div>

          {activities.length > INITIAL_ACTIVITY_COUNT && (
            <button
              onClick={() => setShowAllActivities((current) => !current)}
              className="mt-5 w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-600 transition cursor-pointer hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            >
              {showAllActivities ? "Show Less" : "Show All"}
            </button>
          )}
        </section>

        {/* Activity History Modal */}
        {/* {showHistoryModal && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/40 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setShowHistoryModal(false);
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="activity-history-title"
              className="w-full max-w-2xl rounded-3xl border border-neutral-200 bg-white p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="activity-history-title"
                    className="text-xl font-bold tracking-tight"
                  >
                    Activity History
                  </h2>
                  <p className="mt-1 text-sm text-neutral-500">
                    All activity records for this session.
                  </p>
                </div>
                <button
                  onClick={() => setShowHistoryModal(false)}
                  aria-label="Close activity history"
                  className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5 max-h-[60vh] overflow-y-auto divide-y divide-neutral-100">
                {activityHistory.length > 0 ? (
                  activityHistory.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 py-4"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          activity.connected
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-500"
                        }`}
                      >
                        {activity.connected ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <Unplug size={18} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-neutral-700">
                          <span className="font-semibold text-neutral-900">
                            {activity.app}
                          </span>{" "}
                          {activity.action}
                        </p>
                        <p className="mt-1 text-xs text-neutral-400">
                          {activity.time}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                          activity.connected
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {activity.connected ? "Connected" : "Disconnected"}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center">
                    <Clock size={28} className="mx-auto text-neutral-300" />
                    <p className="mt-3 text-sm font-semibold text-neutral-700">
                      No activity history
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      New activity will appear here.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex justify-end border-t border-neutral-100 pt-4">
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className="rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )} */}

        {/* Footer Note */}
        <p className="flex items-start gap-2 px-1 text-xs leading-5 text-neutral-500">
          <Settings2 size={15} className="mt-0.5 shrink-0" />
          Manage your connected tools from one workspace. Real account
          authorization and data synchronization must be configured for each
          integration.
        </p>
      </div>

      {/* Connect App Modal */}
      {showConnectModal && (
        <div
          className="fixed inset-0 z-50  font-sans flex items-center justify-center bg-neutral-950/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowConnectModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-modal-title"
            className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-primary/10 border border-primary/15 text-primary">
                  <Link2 size={18} />
                </div>

                <h2 id="connect-modal-title" className="mt-4 text-xl font-bold">
                  Connect an app
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                  Choose a service to add to your workspace.
                </p>
              </div>

              <button
                onClick={() => setShowConnectModal(false)}
                aria-label="Close dialog"
                className=" p-2   cursor-pointer text-neutral-900 transition  hover:text-neutral-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {apps.filter((app) => !app.connected).length > 0 ? (
                apps
                  .filter((app) => !app.connected)
                  .map((app) => {
                    const Icon = app.icon;

                    return (
                      <button
                        key={app.id}
                        onClick={() => toggleConnection(app.id)}
                        className="flex w-full items-center gap-3 rounded-[12px] border border-neutral-300 p-1.5 cursor-pointer text-left transition hover:border-primary/40 hover:bg-primary/[0.03]"
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]  ${app.color}`}
                        >
                          <Icon size={18} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">
                            {app.name}
                          </span>

                          <span className="mt-0.5 block text-xs text-neutral-500">
                            Available to connect
                          </span>
                        </span>

                        <Plus
                          size={18}
                          className="shrink-0 text-primary mr-1"
                        />
                      </button>
                    );
                  })
              ) : (
                <div className="rounded-2xl bg-emerald-50 p-5 text-center">
                  <Check size={25} className="mx-auto text-emerald-600" />

                  <p className="mt-2 font-semibold text-emerald-800">
                    All apps connected!
                  </p>

                  <p className="mt-1 text-sm text-emerald-700">
                    There are no more demo integrations available.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
