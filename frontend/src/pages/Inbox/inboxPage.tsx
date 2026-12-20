import { useMemo, useState } from "react";
import {
  AtSign,
  CheckCheck,
  Hash,
  Inbox as InboxIcon,
  MessageSquare,
  UserPlus,
} from "lucide-react";
import { Avatar } from "@components/component";

type FilterType = "All" | "Mentions" | "Comments" | "Invites" | "Channels";

const initialItems = [
  {
    id: "1",
    type: "Mentions" as const,
    user: "MC",
    color: "#8b5cf6",
    title: "Maya mentioned you in Q4 Roadmap",
    text: "@alex — can you review the AI Assist section?",
    time: "2m",
    unread: true,
  },
  {
    id: "2",
    type: "Invites" as const,
    user: "RD",
    color: "#f43f5e",
    title: "Workspace invite",
    text: "Riya invited you to 'Design Crit'",
    time: "14m",
    unread: true,
  },
  {
    id: "3",
    type: "Comments" as const,
    user: "JL",
    color: "#f59e0b",
    title: "New comment on Brand Guidelines",
    text: "Jordan: Should we add a logo lockup section?",
    time: "1h",
    unread: true,
  },
  {
    id: "4",
    type: "Channels" as const,
    user: "EN",
    color: "#0ea5e9",
    title: "12 new messages in #engineering",
    text: "Sam, Jordan and 3 others have been active",
    time: "2h",
    unread: false,
  },
  {
    id: "5",
    type: "Mentions" as const,
    user: "SP",
    color: "#0ea5e9",
    title: "Sam mentioned you in #design-system",
    text: "@alex thoughts on dark token contrast?",
    time: "Yesterday",
    unread: false,
  },
];

const filterTabs: { label: FilterType; icon: typeof InboxIcon }[] = [
  { label: "All", icon: InboxIcon },
  { label: "Mentions", icon: AtSign },
  { label: "Comments", icon: MessageSquare },
  { label: "Invites", icon: UserPlus },
  { label: "Channels", icon: Hash },
];

const typeBadgeIcon = (type: Exclude<FilterType, "All">) => {
  const cls = "h-2.5 w-2.5";
  if (type === "Mentions") return <AtSign className={`${cls} text-[rgb(var(--primary-start))]`} />;
  if (type === "Invites") return <UserPlus className={`${cls} text-rose-500`} />;
  if (type === "Comments") return <MessageSquare className={`${cls} text-amber-500`} />;
  return <Hash className={`${cls} text-sky-500`} />;
};

export default function InboxPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [items, setItems] = useState(initialItems);

  const counts = useMemo(
    () => ({
      All: items.length,
      Mentions: items.filter((i) => i.type === "Mentions").length,
      Comments: items.filter((i) => i.type === "Comments").length,
      Invites: items.filter((i) => i.type === "Invites").length,
      Channels: items.filter((i) => i.type === "Channels").length,
    }),
    [items]
  );

  const filtered = useMemo(
    () => (activeFilter === "All" ? items : items.filter((i) => i.type === activeFilter)),
    [activeFilter, items]
  );

  const markAsRead = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  };

  const markAllAsRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="grid h-[calc(100vh-64px)] grid-cols-1 overflow-hidden ui-surface md:grid-cols-[228px_1fr]">
      <div className="border-b ui-border-muted p-3 md:border-b-0 md:border-r">
        <div className="space-y-1">
          {filterTabs.map((f) => {
            const Icon = f.icon;
            const active = activeFilter === f.label;
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => setActiveFilter(f.label)}
                className={`flex h-9 w-full items-center justify-between rounded-xl px-3 text-[13px] transition ${
                  active
                    ? "bg-[#ECEFFC] font-semibold ui-text-default dark:bg-[rgb(var(--zinc-light))]"
                    : "font-medium ui-text-default hover:bg-[rgb(var(--zinc-light))]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-3.5 w-3.5 ui-text-muted" />
                  <span>{f.label}</span>
                </span>
                <span className="text-[12px] ui-text-muted">{counts[f.label]}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          className="mt-4 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border ui-border-muted ui-surface text-[12.5px] font-medium ui-text-default transition hover:bg-[rgb(var(--zinc-light))]"
        >
          <CheckCheck className="h-3.5 w-3.5 ui-text-muted" />
          <span>Mark all as read</span>
        </button>
      </div>

      <div className="overflow-y-auto divide-y ui-border-muted">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => markAsRead(item.id)}
            className="flex w-full items-center px-6 py-4 text-left transition hover:bg-[rgb(var(--zinc-light))]/60"
          >
            <Avatar
              initials={item.user}
              color={item.color}
              size="md"
              badge={typeBadgeIcon(item.type)}
            />

            <div className="ml-3.5 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-[13.5px] font-semibold leading-tight ui-text-default">
                  {item.title}
                </p>
                {item.unread ? (
                  <span className="h-2 w-2 flex-shrink-0 rounded-full bg-[rgb(var(--primary-start))]" />
                ) : null}
              </div>
              <p className="mt-0.5 truncate text-[12.5px] ui-text-muted">{item.text}</p>
            </div>

            <span className="ml-4 flex-shrink-0 text-[12px] ui-text-muted">{item.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
