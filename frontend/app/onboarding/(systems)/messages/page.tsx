"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  Send,
  ArrowLeft,
  CheckCheck,
  X,
  Plus,
  SendIcon,
} from "lucide-react";

type Conversation = {
  id: number;
  name: string;
  message: string;
  time: string;
  initials: string;
  color: string;
  unread: number;
  online: boolean;
};

type ChatMessage = {
  id: number;
  text: string;
  time: string;
  sender: "me" | "them";
};

const conversations: Conversation[] = [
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
    initials: "U",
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
    initials: "A",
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
    initials: "A",
    color: "bg-amber-100 text-amber-700",
    unread: 0,
    online: false,
  },
];

export default function Page() {
  // States
  const [activeId, setActiveId] = useState<number | null>(1);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const textRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial messages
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
    5: [],
    6: [],
    7: [],
    8: [],
  });

  // Active conversation
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  // Search conversations
  const filteredConversations = conversations.filter((conversation) =>
    `${conversation.name} ${conversation.message}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Automatically scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [chatMessages, activeId]);

  // Handle textarea resizing
  function handleMessageChange(
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) {
    setMessage(event.target.value);

    const textarea = event.target;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 112)}px`;
  }

  // Send message
  function sendMessage() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || activeId === null) return;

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
      [activeId]: [
        ...(previous[activeId] || []),
        newMessage,
      ],
    }));

    setMessage("");

    if (textRef.current) {
      textRef.current.style.height = "40px";
      textRef.current.focus();
    }
  }

  // Select conversation
  function selectConversation(id: number) {
    setActiveId(id);
    setMobileChatOpen(true);
  }

  // Close chat
  function closeChat() {
    setActiveId(null);
    setMobileChatOpen(false);
    setMessage("");
  }

  // New message
  function handleNewMessage() {
    const name = window.prompt("Enter a contact name:");

    if (!name?.trim()) return;

    const existingContact = conversations.find(
      (conversation) =>
        conversation.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (existingContact) {
      selectConversation(existingContact.id);
      return;
    }

    alert(
      "This contact is not in your conversation list. Connect a contact directory or backend to create new conversations."
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] min-h-150 w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white font-sans shadow-sm">

      <div className="flex h-full min-w-0 w-full">

        {/* LEFT: CONVERSATION LIST */}
        <aside
          className={`
            ${
              mobileChatOpen ? "hidden lg:flex" : "flex"
            }
            min-w-0 shrink-0 flex-col border-r border-neutral-200
            ${
              activeId === null
                ? "w-full"
                : "w-full lg:w-[40%] xl:w-[38%]"
            }
          `}
        >

          {/* Header */}
          <div className="flex items-center justify-between gap-2 px-4 py-5 sm:px-5">

            <h1 className="text-xl font-bold tracking-tight text-neutral-900">
              Messages
            </h1>

            {/* <button
              type="button"
              onClick={handleNewMessage}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90 sm:px-4 sm:text-sm"
            >
              <Plus size={16} />
              New Message
            </button> */}

          </div>

          {/* Search */}
          <div className="px-4 py-3 sm:px-5">
            <div className="relative">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search conversations..."
                className="w-full min-w-0 rounded-2xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-primary/50 focus:ring-2 focus:ring-primary/10"
              />

            </div>
          </div>

          {/* Conversation List */}
          <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">

            <p className="px-3 py-4 text-[11px] font-medium tracking-[0.14em] text-neutral-400">
              ALL CONVERSATIONS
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
                  className={`
                    mb-1 flex w-full min-w-0 items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200
                    ${
                      active
                        ? "border-none bg-primary/7"
                        : "border-transparent hover:bg-neutral-100"
                    }
                  `}
                >

                  {/* Avatar */}
                  <div className="relative shrink-0">

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${conversation.color}`}
                    >
                      {conversation.initials}
                    </div>

                    {/* {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
                    )} */}

                  </div>

                  {/* Conversation Details */}
                  <div className="min-w-0 flex-1">

                    <div className="mb-1 flex min-w-0 items-center justify-between gap-2">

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

                    <div className="flex min-w-0 items-center justify-between gap-2">

                      <p className="min-w-0 flex-1 truncate text-xs text-neutral-500">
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
        </aside>

        {/* RIGHT: CHAT PANEL */}
        {activeId !== null && activeConversation && (
          <section
            className={`
              min-w-0 flex-1 flex-col overflow-hidden bg-white
              ${
                mobileChatOpen
                  ? "flex"
                  : "hidden md:flex"
              }
            `}
          >

            {/* Chat Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-neutral-200 px-4 py-4 sm:px-6">

              <div className="flex min-w-0 items-center gap-3">

                {/* Mobile Back Button */}
                <button
                  type="button"
                  onClick={() => setMobileChatOpen(false)}
                  className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 md:hidden"
                  aria-label="Back to conversations"
                >
                  <ArrowLeft size={19} />
                </button>

                {/* Avatar */}
                <div className="relative shrink-0">

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${activeConversation.color}`}
                  >
                    {activeConversation.initials}
                  </div>

                  {/* {activeConversation.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  )} */}

                </div>

                {/* User Details */}
                <div className="min-w-0">

                  <h2 className="truncate text-sm font-bold text-neutral-900">
                    {activeConversation.name}
                  </h2>

                  <div className="mt-1 flex items-center gap-1.5">

                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeConversation.online
                          ? "bg-emerald-500"
                          : "bg-neutral-400"
                      }`}
                    />

                    <p className="text-xs text-neutral-500">
                      {activeConversation.online ? "Online" : "Offline"}
                    </p>

                  </div>

                </div>
              </div>

              {/* Close Chat */}
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X size={20} />
              </button>

            </div>

            {/* Messages Area */}
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto bg-neutral-50/60 px-4 py-6 sm:px-6">

              {/* Date */}
              <div className="flex justify-center">
                <span className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-[10px] font-medium text-neutral-400">
                  Today
                </span>
              </div>

              {/* Message List */}
              {(chatMessages[activeId] || []).map((chatMessage) => {

                const mine = chatMessage.sender === "me";

                return (
                  <div
                    key={chatMessage.id}
                    className={`flex w-full ${
                      mine ? "justify-end" : "justify-start"
                    }`}
                  >

                    <div
                      className={`flex min-w-0 max-w-[85%] sm:max-w-[75%] flex-col gap-1.5 ${
                        mine ? "items-end" : "items-start"
                      }`}
                    >

                      {/* Message Bubble */}
                      <div
                        className={`
                          w-fit max-w-full wrap-break-word whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed
                          ${
                            mine
                              ? "rounded-br-sm bg-primary text-white"
                              : "rounded-bl-sm border border-neutral-200 bg-white text-neutral-700"
                          }
                        `}
                      >
                        {chatMessage.text}
                      </div>

                      {/* Time and Read Status */}
                      <div
                        className={`flex items-center gap-1 text-[10px] text-neutral-400 ${
                          mine ? "justify-end" : ""
                        }`}
                      >
                        {chatMessage.time}

                        {mine && (
                          <CheckCheck
                            size={13}
                            className="text-primary"
                          />
                        )}

                      </div>

                    </div>

                  </div>
                );
              })}

              {/* Auto Scroll Reference */}
              <div ref={messagesEndRef} />

            </div>

            {/* Message Composer */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="shrink-0 border-t border-neutral-200 bg-white p-3 sm:px-6 sm:py-4"
            >

        <div  className="flex gap-2 h-10">
          <div className="mx-auto flex w-full max-w-4xl min-w-0 rounded-2xl border border-neutral-300 bg-neutral-50 shadow-sm transition focus-within:border-primary/40 focus-within:shadow-md">

            {/* Textarea */}
            <textarea
              ref={textRef}
              rows={1}
              value={message}
              onChange={handleMessageChange}
              onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              sendMessage();
            }
            }}
             placeholder="Message Omnify..."
             className="block min-h-10 max-h-28 min-w-0 flex-1 resize-none overflow-y-auto bg-transparent px-3 py-2 text-sm leading-6 text-neutral-800 outline-none placeholder:text-neutral-400 focus-visible:ring-0"
          />
      
          </div>

          {/* Send Button */} 
          <button
            type="submit"
            disabled={!message.trim()}
            aria-label="Send message"
            className="mb-0.5 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/90 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-send-horizontal preview-icon"><path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"/><path d="M6 12h16"/></svg>
          </button>  
        </div> 
        
       </form>

       </section>
      )}

      </div>
    </div>
  );
}
