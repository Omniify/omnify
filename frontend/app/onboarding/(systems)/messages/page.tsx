"use client";

import { useState } from "react";
import {
  MessageSquareText,
  Search,
  Plus,
  Phone,
  Video,
  MoreVertical,
  Send,
  Paperclip,
  Smile,
  ArrowLeft,
  CheckCheck,
} from "lucide-react";

const conversations = [
  {
    id: 1,
    name: "Aishwarya",
    message: "Lorem ipsum dolor, sit amet consectetur...",
    time: "12:28 PM",
    initials: "A",
    color: "bg-rose-100 text-rose-600",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Rahul Sharma",
    message: "The project looks great!",
    time: "11:45 AM",
    initials: "R",
    color: "bg-emerald-100 text-emerald-700",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "Priya Verma",
    message: "I'll share the files shortly.",
    time: "10:30 AM",
    initials: "P",
    color: "bg-violet-100 text-violet-700",
    unread: 0,
    online: false,
  },
  {
    id: 4,
    name: "Uzwal",
    message: "You: Thanks everyone!",
    time: "Yesterday",
    initials: "O",
    color: "bg-amber-100 text-amber-700",
    unread: 0,
    online: false,
  },
  {
    id: 5,
    name: "Arun",
    message: "Lorem ipsum dolor, sit amet consectetur...",
    time: "12:28 PM",
    initials: "A",
    color: "bg-rose-100 text-rose-600",
    unread: 2,
    online: true,
  },
  {
    id: 6,
    name: "Anuj",
    message: "The project looks great!",
    time: "11:45 AM",
    initials: "R",
    color: "bg-emerald-100 text-emerald-700",
    unread: 0,
    online: true,
  },
  {
    id: 7,
    name: "Pankaj",
    message: "I'll share the files shortly.",
    time: "10:30 AM",
    initials: "P",
    color: "bg-violet-100 text-violet-700",
    unread: 0,
    online: false,
  },
  {
    id: 8,
    name: "Aman",
    message: "You: Thanks everyone!",
    time: "Yesterday",
    initials: "O",
    color: "bg-amber-100 text-amber-700",
    unread: 0,
    online: false,
  },
];

type ChatMessage = {
  id: number;
  text: string;
  time: string;
  sender: "me" | "them";
};

export default function Page() {
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  const [chatMessages, setChatMessages] = useState<
    Record<number, ChatMessage[]>
  >({
    1: [
      {
        id: 1,
        text: "Hey! How is the project going?",
        time: "12:20 PM",
        sender: "them",
      },
      {
        id: 2,
        text: "It's going well! I'm just finishing the dashboard UI.",
        time: "12:24 PM",
        sender: "me",
      },
      {
        id: 3,
        text: "That's great! Can you share the latest update?",
        time: "12:28 PM",
        sender: "them",
      },
    ],
    2: [
      {
        id: 1,
        text: "The project looks great!",
        time: "11:45 AM",
        sender: "them",
      },
    ],
    3: [
      {
        id: 1,
        text: "I'll share the files shortly.",
        time: "10:30 AM",
        sender: "them",
      },
    ],
    4: [
      {
        id: 1,
        text: "Thanks everyone!",
        time: "Yesterday",
        sender: "me",
      },
    ],
  });

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  )!;

  const filteredConversations = conversations.filter((conversation) =>
    `${conversation.name} ${conversation.message}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function sendMessage() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const newMessage: ChatMessage = {
      id: Date.now(),
      text: trimmedMessage,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "me",
    };

    setChatMessages((previous) => ({
      ...previous,
      [activeId]: [...(previous[activeId] || []), newMessage],
    }));

    setMessage("");
  }

  function selectConversation(id: number) {
    setActiveId(id);
    setMobileChatOpen(true);
  }

  return (
    <div className="h-full min-h-150 w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white font-sans shadow-sm">
      <div className="flex h-full min-h-150">
        {/* LEFT: CONVERSATION LIST */}
        <aside
          className={`w-full shrink-0 flex-col border-r border-neutral-200 md:flex md:w-85 lg:w-95 ${
            mobileChatOpen ? "hidden" : "flex"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-neutral-100 px-5 py-5">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-neutral-900">
                Messages
              </h1>
            </div>

            <button
              type="button"
              onClick={() => {
                const name = window.prompt("Enter a contact name");
                if (name?.trim()) {
                  alert(
                    `New conversation with ${name.trim()} requires a contact directory or backend integration.`
                  );
                }
              }}
              className="flex items-center gap-1.5 rounded-2xl bg-primary px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              <Plus size={15} />
              New Message
            </button>
          </div>

          {/* Search */}
          <div className="border-neutral-100 px-4 py-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 py-1.75 pl-10 pr-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>

          {/* Conversation items */}
          <div className="flex-1 overflow-y-auto p-2">
            <p className="px-3 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
              All conversations
            </p>

            {filteredConversations.map((conversation) => {
              const active = activeId === conversation.id;
              const lastMessage =
                chatMessages[conversation.id]?.slice(-1)[0]?.text ||
                conversation.message;

              return (
                <button
                  type="button"
                  key={conversation.id}
                  onClick={() => selectConversation(conversation.id)}
                  className={`mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    active
                      ? "border border-primary/10 bg-primary/10"
                      : "border border-transparent hover:bg-neutral-50"
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${conversation.color}`}
                    >
                      {conversation.initials}
                    </div>

                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                    )}
                  </div>

                  {/* Name and message */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span
                        className={`truncate text-sm ${
                          active
                            ? "font-bold text-neutral-900"
                            : "font-semibold text-neutral-800"
                        }`}
                      >
                        {conversation.name}
                      </span>

                      <span className="shrink-0 text-[10px] text-neutral-400">
                        {conversation.time}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-neutral-500">
                        {lastMessage}
                      </p>

                      {conversation.unread > 0 && (
                        <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}

            {filteredConversations.length === 0 && (
              <div className="px-4 py-10 text-center">
                <Search
                  size={25}
                  className="mx-auto mb-3 text-neutral-300"
                />
                <p className="text-sm font-medium text-neutral-600">
                  No conversations found
                </p>
                <p className="mt-1 text-xs text-neutral-400">
                  Try another search term.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-neutral-100 px-4 py-3 font-sans">
            <p className="text-center text-[11px] text-neutral-400">
              Your workspace conversations
            </p>
          </div>
        </aside>

        {/* RIGHT: CHAT PANEL */}
        <section
          className={`min-w-0 flex-1 flex-col bg-white ${
            mobileChatOpen ? "flex" : "hidden md:flex"
          }`}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4 sm:px-6 font-sans">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileChatOpen(false)}
                className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 md:hidden"
                aria-label="Back to conversations"
              >
                <ArrowLeft size={19} />
              </button>

              <div className="relative shrink-0">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${activeConversation.color}`}
                >
                  {activeConversation.initials}
                </div>
                {activeConversation.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                )}
              </div>

              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-neutral-900">
                  {activeConversation.name}
                </h2>
                <p className="mt-0.5 text-[11px] text-neutral-500">
                  {activeConversation.online
                    ? "Online"
                    : "Offline"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Voice call"
                title="Voice call"
                className="rounded-lg p-2.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-primary"
              >
                <Phone size={18} />
              </button>
              <button
                type="button"
                aria-label="Video call"
                title="Video call"
                className="rounded-lg p-2.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-primary"
              >
                <Video size={19} />
              </button>
              <button
                type="button"
                aria-label="More options"
                title="More options"
                className="rounded-lg p-2.5 text-neutral-500 transition hover:bg-neutral-100"
              >
                <MoreVertical size={19} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto bg-neutral-50/60 px-4 py-6 sm:px-6 font-sans">
            <div className="flex justify-center">
              <span className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-[10px] font-medium text-neutral-400">
                Today
              </span>
            </div>

            {(chatMessages[activeId] || []).map((chatMessage) => {
              const mine = chatMessage.sender === "me";

              return (
                <div
                  key={chatMessage.id}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] ${
                      mine ? "items-end" : "items-start"
                    } flex flex-col gap-1.5`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        mine
                          ? "rounded-br-sm bg-primary text-white"
                          : "rounded-bl-sm border border-neutral-200 bg-white text-neutral-700"
                      }`}
                    >
                      {chatMessage.text}
                    </div>

                    <div
                      className={`flex items-center gap-1 text-[10px] text-neutral-400 ${
                        mine ? "justify-end" : ""
                      }`}
                    >
                      {chatMessage.time}
                      {mine && (
                        <CheckCheck size={13} className="text-primary" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message composer */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className=" border-neutral-200 bg-white p-4 sm:px-6 sm:py-5"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 transition focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
              <button
                type="button"
                aria-label="Attach file"
                title="Attach file"
                className="mb-2.5 ml-1.5 shrink-0 rounded-2xl text-neutral-400 transition hover:text-neutral-700"
              >
                <Paperclip size={19} />
              </button>

              <textarea
                rows={1}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Type your message..."
                className="max-h-28 min-h-10 flex-1 resize-y bg-transparent px-0.5 py-2.5 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
              />

              <button
                type="button"
                aria-label="Emoji"
                title="Emoji"
                className="mb-0.5 shrink-0 rounded-2xl p-2 text-neutral-400 transition hover:bg-neutral-200 hover:text-neutral-700"
              >
                <Smile size={20} />
              </button>

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Send message"
                className="m-1 p-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
