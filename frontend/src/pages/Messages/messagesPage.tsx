import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AtSign,
  CheckCheck,
  Paperclip,
  Pin,
  Plus,
  Search,
  Send,
  Smile,
  Users,
} from "lucide-react";
import { Avatar, Badge } from "@components/component";

interface ChatMessage {
  id: string;
  user: string;
  initials: string;
  color: string;
  time: string;
  text: string;
  reactions?: { emoji: string; count: number; reacted?: boolean }[];
  read?: boolean;
}

const initialThreads: Record<string, { messages: ChatMessage[] }> = {
  general: {
    messages: [
      {
        id: "g1",
        user: "Riya Das",
        initials: "RD",
        color: "#f43f5e",
        time: "9:00 AM",
        text: "Welcome to the team, everyone! 👋",
        reactions: [{ emoji: "❤️", count: 8 }],
      },
    ],
  },
  "design-system": {
    messages: [
      {
        id: "d1",
        user: "Maya Chen",
        initials: "MC",
        color: "#8b5cf6",
        time: "10:24 AM",
        text: "Pushed the new color tokens to the design system 🎨",
        reactions: [
          { emoji: "🎉", count: 4 },
          { emoji: "🔥", count: 2 },
        ],
      },
      {
        id: "d2",
        user: "Jordan Lee",
        initials: "JL",
        color: "#f59e0b",
        time: "10:26 AM",
        text: "Love the contrast tweaks. Should we keep `--accent` for backwards compat?",
      },
      {
        id: "d3",
        user: "Alex Kim",
        initials: "AK",
        color: "#10b981",
        time: "10:27 AM",
        text: "+1 on backwards compat for one release cycle.",
        reactions: [{ emoji: "👍", count: 3 }],
        read: true,
      },
    ],
  },
  engineering: {
    messages: [
      {
        id: "e1",
        user: "Sam Patel",
        initials: "SP",
        color: "#0ea5e9",
        time: "11:02 AM",
        text: "Auth refactor is merged. p99 latency dropped 40%.",
        reactions: [{ emoji: "🚀", count: 6 }],
      },
    ],
  },
  product: { messages: [] },
  random: { messages: [] },
  "dm-maya": {
    messages: [
      {
        id: "m1",
        user: "Maya Chen",
        initials: "MC",
        color: "#8b5cf6",
        time: "9:48 AM",
        text: "Got a sec to chat about the editor toolbar?",
      },
    ],
  },
  "dm-jordan": {
    messages: [
      {
        id: "j1",
        user: "Jordan Lee",
        initials: "JL",
        color: "#f59e0b",
        time: "10:15 AM",
        text: "Let me know once you test the WebSocket reconnect flow.",
      },
    ],
  },
  "dm-sam": {
    messages: [
      {
        id: "s1",
        user: "Sam Patel",
        initials: "SP",
        color: "#0ea5e9",
        time: "Yesterday",
        text: "Shared the updated API docs with engineering.",
      },
    ],
  },
};

const channels = [
  { name: "general", badge: null },
  { name: "design-system", badge: 3 },
  { name: "engineering", badge: 12 },
  { name: "product", badge: null },
  { name: "random", badge: null },
];

const directMessages = [
  { id: "dm-maya", initials: "MC", name: "Maya Chen", color: "#8b5cf6", online: true },
  { id: "dm-jordan", initials: "JL", name: "Jordan Lee", color: "#f59e0b", online: true },
  { id: "dm-sam", initials: "SP", name: "Sam Patel", color: "#0ea5e9", online: false },
];

const presenceDots = ["#8b5cf6", "#f59e0b", "#0ea5e9", "#10b981"];

function renderMessageText(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={idx}
        className="rounded bg-[rgb(var(--zinc-light))] px-1.5 py-0.5 font-mono text-[12.5px] ui-text-default"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export default function MessagesPage() {
  const { channel = "general" } = useParams();
  const [threads, setThreads] = useState(initialThreads);
  const [draft, setDraft] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const isDm = channel.startsWith("dm-");
  const dmPerson = directMessages.find((d) => d.id === channel);
  const composerTarget = isDm ? dmPerson?.name ?? "message" : `# ${channel}`;

  const messages = useMemo(() => {
    const list = threads[channel]?.messages ?? [];
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (m) => m.text.toLowerCase().includes(q) || m.user.toLowerCase().includes(q)
    );
  }, [channel, threads, searchQuery]);

  const handleSend = () => {
    if (!draft.trim()) return;
    const newMsg: ChatMessage = {
      id: String(Date.now()),
      user: "Alex Kim",
      initials: "AK",
      color: "#10b981",
      time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
      text: draft.trim(),
      read: true,
    };
    setThreads((prev) => ({
      ...prev,
      [channel]: {
        messages: [...(prev[channel]?.messages ?? []), newMsg],
      },
    }));
    setDraft("");
  };

  const toggleReaction = (msgId: string, emoji: string) => {
    setThreads((prev) => {
      const current = prev[channel]?.messages ?? [];
      return {
        ...prev,
        [channel]: {
          messages: current.map((msg) => {
            if (msg.id !== msgId || !msg.reactions) return msg;
            return {
              ...msg,
              reactions: msg.reactions.map((r) =>
                r.emoji === emoji
                  ? {
                      ...r,
                      reacted: !r.reacted,
                      count: r.reacted ? r.count - 1 : r.count + 1,
                    }
                  : r
              ),
            };
          }),
        },
      };
    });
  };

  return (
    <div className="grid h-[calc(100vh-64px)] grid-cols-1 overflow-hidden ui-surface md:grid-cols-[232px_1fr]">
      <div className="flex flex-col overflow-y-auto border-b ui-border-muted p-3 md:border-b-0 md:border-r">
        <label className="flex h-9 items-center rounded-xl border ui-border-muted bg-[rgb(var(--zinc-light))] px-3 text-[13px] ui-text-muted focus-within:border-[rgb(var(--form-border-focus))] focus-within:bg-[rgb(var(--card))]">
          <Search className="mr-2 h-3.5 w-3.5 shrink-0" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search messages"
            className="w-full bg-transparent text-[13px] ui-text-default outline-none placeholder:text-[rgb(var(--muted-text))]"
          />
        </label>

        <p className="mt-5 mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider ui-text-muted">
          Channels
        </p>
        <div className="space-y-0.5">
          {channels.map((ch) => {
            const active = channel === ch.name;
            return (
              <Link
                key={ch.name}
                to={`/chat/${ch.name}`}
                className={`flex h-8 items-center rounded-xl px-2.5 text-[13.5px] transition ${
                  active
                    ? "bg-[#ECEFFC] font-semibold ui-text-default dark:bg-[rgb(var(--zinc-light))]"
                    : "ui-text-default/80 hover:bg-[rgb(var(--zinc-light))]"
                }`}
              >
                <span className="mr-2 ui-text-muted">#</span>
                <span className="flex-1 truncate">{ch.name}</span>
                {ch.badge ? <Badge variant="primary">{ch.badge}</Badge> : null}
              </Link>
            );
          })}
        </div>

        <p className="mt-6 mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider ui-text-muted">
          Direct messages
        </p>
        <div className="space-y-0.5">
          {directMessages.map((dm) => {
            const active = channel === dm.id;
            return (
              <Link
                key={dm.id}
                to={`/chat/${dm.id}`}
                className={`flex h-9 items-center gap-2.5 rounded-xl px-2 text-[13.5px] transition ${
                  active
                    ? "bg-[#ECEFFC] font-semibold ui-text-default dark:bg-[rgb(var(--zinc-light))]"
                    : "ui-text-default/85 hover:bg-[rgb(var(--zinc-light))]"
                }`}
              >
                <Avatar
                  initials={dm.initials}
                  color={dm.color}
                  size="xs"
                  status={dm.online ? "online" : undefined}
                />
                <span className="truncate">{dm.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex h-full min-w-0 flex-col overflow-hidden">
        {!isDm && (
          <div className="flex h-11 flex-shrink-0 items-center justify-between border-b ui-border-muted px-6">
            <div className="flex items-center gap-4 text-[12px] ui-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Pin className="h-3.5 w-3.5" />
                4 pinned
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                14 members
              </span>
            </div>
            <div className="flex -space-x-1.5">
              {presenceDots.map((bg) => (
                <span
                  key={bg}
                  className="h-5 w-5 rounded-full border-2 border-[rgb(var(--card))]"
                  style={{ background: bg }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {messages.length > 0 && (
            <div className="mx-auto w-fit rounded-full border ui-border-muted ui-surface px-3 py-0.5 text-[11px] font-medium ui-text-muted">
              Today
            </div>
          )}

          {messages.length ? (
            messages.map((m) => (
              <div key={m.id} className="flex items-start gap-3.5">
                <Avatar
                  initials={m.initials}
                  color={m.color}
                  size="md"
                  shape="rounded"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[13.5px] font-semibold ui-text-default">
                        {m.user}
                      </span>
                      <span className="text-[11.5px] ui-text-muted">{m.time}</span>
                    </div>
                    {m.read ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[rgb(var(--primary-start))]">
                        <CheckCheck className="h-3 w-3" />
                        Read
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed ui-text-default">
                    {renderMessageText(m.text)}
                  </p>
                  {m.reactions?.length ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.reactions.map((r) => (
                        <button
                          key={r.emoji}
                          type="button"
                          onClick={() => toggleReaction(m.id, r.emoji)}
                          className={`inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12px] transition ${
                            r.reacted
                              ? "border-[rgb(var(--primary-start))] bg-[rgb(var(--accent))] text-[rgb(var(--primary-start))]"
                              : "ui-border-muted bg-[rgb(var(--zinc-light))] ui-text-default hover:border-[rgb(var(--form-border))]"
                          }`}
                        >
                          <span>{r.emoji}</span>
                          <span className="font-medium">{r.count}</span>
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="text-xl font-bold ui-text-default">
                  Welcome to {composerTarget}
                </p>
                <p className="mt-1.5 text-[13.5px] ui-text-muted">
                  This is a brand new conversation. Share an update, drop a link, or start a thread.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex-shrink-0 px-6 pb-4 pt-2">
          <div className="rounded-2xl border ui-border ui-surface px-4 py-3 shadow-[0_1px_4px_rgba(15,23,42,0.03)] focus-within:border-[rgb(var(--form-border-focus))]">
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={`Message ${composerTarget}`}
              className="w-full resize-none bg-transparent text-[13.5px] ui-text-default outline-none placeholder:text-[rgb(var(--muted-text))]"
            />
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-3 ui-text-muted">
                <button
                  type="button"
                  aria-label="Add attachment"
                  className="rounded p-1 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Attach file"
                  className="rounded p-1 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDraft((d) => `${d}@`)}
                  aria-label="Mention teammate"
                  className="rounded p-1 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
                >
                  <AtSign className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDraft((d) => `${d}😊`)}
                  aria-label="Add emoji"
                  className="rounded p-1 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
                >
                  <Smile className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleSend}
                disabled={!draft.trim()}
                className={`inline-flex h-8 items-center gap-1.5 rounded-xl ui-gradient px-3.5 text-[12.5px] font-semibold text-white transition ${
                  draft.trim() ? "opacity-100 hover:opacity-95" : "opacity-55"
                }`}
              >
                <span>Send</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
