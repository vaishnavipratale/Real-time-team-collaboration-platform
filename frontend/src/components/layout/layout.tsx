import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Inbox,
  LayoutGrid,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  User,
} from "lucide-react";
import { useSession } from "@context/sessionContext";
import { useDocuments } from "@context/documentsStore";
import { Avatar, Badge, Modal, ThemeToggle } from "@components/component";

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { label: "Dashboard", to: "/dashboard", match: "/dashboard", badge: null },
  { label: "Inbox", to: "/inbox", match: "/inbox", badge: 3 },
  { label: "Messages", to: "/chat/general", match: "/chat", badge: 4 },
  { label: "Documents", to: "/documents/q4-roadmap", match: "/documents", badge: null },
  { label: "Settings", to: "/settings", match: "/settings", badge: null },
];

const initialChannels = [
  { name: "general", badge: null },
  { name: "design-system", badge: 3 },
  { name: "engineering", badge: 12 },
  { name: "product", badge: null },
  { name: "random", badge: null },
];

const channelSubtitles: Record<string, string> = {
  general: "Company-wide announcements",
  "design-system": "A space for our design language",
  engineering: "Shipping the platform",
  product: "Roadmap, specs, ideas",
  random: "Off-topic chatter",
};

const dmTitles: Record<string, { name: string; status: string }> = {
  "dm-maya": { name: "Maya Chen", status: "Active now" },
  "dm-jordan": { name: "Jordan Lee", status: "Busy" },
  "dm-sam": { name: "Sam Patel", status: "Online" },
};

const topMembers = [
  { initial: "A", bg: "#10b981" },
  { initial: "M", bg: "#8b5cf6" },
  { initial: "J", bg: "#f59e0b" },
  { initial: "S", bg: "#0ea5e9" },
];

const navIcon = (name: string) => {
  const cls = "h-4 w-4";
  if (name === "Dashboard") return <LayoutGrid className={cls} />;
  if (name === "Inbox") return <Inbox className={cls} />;
  if (name === "Messages") return <MessageSquare className={cls} />;
  if (name === "Documents") return <FileText className={cls} />;
  return <Settings className={cls} />;
};

function InviteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [rows, setRows] = useState([{ email: "", role: "Member" }]);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("https://nova.app/invite/8f3a-2c91-7b4e");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 900);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-[490px]"
      title="Invite teammates to Nova Labs"
      subtitle="They'll get an email invite and can join instantly."
    >
      <div className="space-y-2.5">
        {rows.map((row, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="email"
              value={row.email}
              onChange={(e) => {
                const next = [...rows];
                next[idx] = { ...next[idx], email: e.target.value };
                setRows(next);
              }}
              className="ui-input h-10 flex-1 rounded-xl text-sm"
              placeholder="name@company.com"
            />
            <select
              value={row.role}
              onChange={(e) => {
                const next = [...rows];
                next[idx] = { ...next[idx], role: e.target.value };
                setRows(next);
              }}
              className="ui-input h-10 w-[120px] rounded-xl text-sm"
            >
              <option>Member</option>
              <option>Admin</option>
              <option>Guest</option>
            </select>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setRows([...rows, { email: "", role: "Member" }])}
        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[rgb(var(--primary-start))] hover:opacity-80"
      >
        <Plus className="h-3.5 w-3.5" /> Add another
      </button>

      <div className="mt-5 rounded-xl border ui-border-muted bg-[rgb(var(--zinc-light))] p-3.5">
        <p className="text-xs font-semibold ui-text-default">Or share an invite link</p>
        <div className="mt-2 flex gap-2">
          <input
            readOnly
            value="https://nova.app/invite/8f3a-2c91-7b4e"
            className="h-9 flex-1 rounded-xl border ui-border-muted ui-surface px-3 text-xs ui-text-muted outline-none"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border ui-border ui-surface px-3 text-xs font-medium ui-text-default hover:bg-[rgb(var(--zinc-light))]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-2.5">
        <button
          type="button"
          onClick={onClose}
          className="h-9 rounded-xl border ui-border ui-surface px-4 text-xs font-semibold ui-text-default hover:bg-[rgb(var(--zinc-light))]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSend}
          className="h-9 rounded-xl ui-gradient px-4 text-xs font-semibold text-white shadow-sm hover:opacity-95"
        >
          {sent ? "Invites sent!" : "Send invites"}
        </button>
      </div>
    </Modal>
  );
}

function CreateChannelModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
}) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!cleaned) return;
    onCreate(cleaned);
    setName("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-[420px]"
      title="Create a channel"
      subtitle="Channels organize conversations around a topic or team."
    >
      <form onSubmit={handleSubmit}>
        <label className="block">
          <span className="text-xs font-semibold ui-text-default">Channel name</span>
          <div className="mt-1.5 flex h-10 items-center rounded-xl border ui-border bg-[rgb(var(--form-bg))] px-3">
            <span className="mr-1.5 text-sm ui-text-muted">#</span>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. launch-plan"
              className="w-full bg-transparent text-sm ui-text-default outline-none placeholder:text-[rgb(var(--muted-text))]"
            />
          </div>
        </label>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-xl border ui-border ui-surface px-4 text-xs font-semibold ui-text-default"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-9 rounded-xl ui-gradient px-4 text-xs font-semibold text-white"
          >
            Create channel
          </button>
        </div>
      </form>
    </Modal>
  );
}

function CreateDocumentModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (title: string, category: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Engineering");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate(title.trim(), category);
    setTitle("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-[420px]"
      title="New document"
      subtitle="Create a collaborative document for your team."
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <label className="block">
          <span className="text-xs font-semibold ui-text-default">Document title</span>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Product Launch Spec"
            className="ui-input mt-1.5 h-10 rounded-xl"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold ui-text-default">Team / Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="ui-input mt-1.5 h-10 rounded-xl"
          >
            <option>Engineering</option>
            <option>Design</option>
            <option>Product</option>
            <option>People</option>
          </select>
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-xl border ui-border ui-surface px-4 text-xs font-semibold ui-text-default"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-9 rounded-xl ui-gradient px-4 text-xs font-semibold text-white"
          >
            Create document
          </button>
        </div>
      </form>
    </Modal>
  );
}

function QuickSearchModal({
  open,
  onClose,
  channels,
}: {
  open: boolean;
  onClose: () => void;
  channels: { name: string; badge: number | null }[];
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { documents } = useDocuments();

  if (!open) return null;

  const items = [
    ...navItems.map((n) => ({ label: n.label, sub: "Page", to: n.to })),
    ...channels.map((c) => ({ label: `# ${c.name}`, sub: "Channel", to: `/chat/${c.name}` })),
    ...documents.map((d) => ({
      label: d.title,
      sub: `Document · ${d.category}`,
      to: `/documents/${d.id}`,
    })),
    { label: "Maya Chen", sub: "Direct message", to: "/chat/dm-maya" },
    { label: "Jordan Lee", sub: "Direct message", to: "/chat/dm-jordan" },
    { label: "Sam Patel", sub: "Direct message", to: "/chat/dm-sam" },
  ].filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-24 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] overflow-hidden rounded-2xl border ui-border-muted ui-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b ui-border-muted px-4">
          <Search className="mr-2.5 h-4 w-4 ui-text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search workspace, channels, people, documents..."
            className="h-12 flex-1 bg-transparent text-sm ui-text-default outline-none placeholder:text-[rgb(var(--muted-text))]"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border ui-border-muted px-1.5 py-0.5 text-[11px] ui-text-muted"
          >
            ESC
          </button>
        </div>
        <div className="max-h-[300px] overflow-y-auto p-2">
          {items.length ? (
            items.map((item) => (
              <button
                key={`${item.sub}-${item.label}`}
                type="button"
                onClick={() => {
                  navigate(item.to);
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm ui-text-default hover:bg-[rgb(var(--zinc-light))]"
              >
                <span className="font-medium">{item.label}</span>
                <span className="text-xs ui-text-muted">{item.sub}</span>
              </button>
            ))
          ) : (
            <p className="px-3 py-6 text-center text-sm ui-text-muted">No matching results</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useSession();
  const { documents, getDocument, createDocument } = useDocuments();

  const [inviteOpen, setInviteOpen] = useState(false);
  const [channelModalOpen, setChannelModalOpen] = useState(false);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [channels, setChannels] = useState(initialChannels);
  const [workspaceSearch, setWorkspaceSearch] = useState("");

  const profileRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
      if (workspaceRef.current && !workspaceRef.current.contains(event.target as Node)) {
        setWorkspaceMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const activeWorkspaceName =
    localStorage.getItem("activeWorkspaceName") || "Nova Labs";
  const workspaceInitials = activeWorkspaceName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const meta = useMemo(() => {
    if (pathname.startsWith("/chat/")) {
      const slug = pathname.replace("/chat/", "");
      if (dmTitles[slug]) {
        return { title: dmTitles[slug].name, subtitle: dmTitles[slug].status };
      }
      return {
        title: `# ${slug}`,
        subtitle: channelSubtitles[slug] ?? "Team channel",
      };
    }
    if (pathname.startsWith("/messages")) {
      return { title: "# general", subtitle: channelSubtitles.general };
    }
    if (pathname.startsWith("/documents")) {
      const slug = pathname.replace("/documents/", "").replace("/documents", "");
      const doc = getDocument(slug || "q4-roadmap");
      return { title: doc.title, subtitle: `Documents · ${doc.category}` };
    }
    if (pathname.startsWith("/settings")) {
      return { title: "Settings", subtitle: "Manage your workspace" };
    }
    if (pathname.startsWith("/inbox")) {
      return { title: "Inbox", subtitle: "3 unread notifications" };
    }
    return { title: "Dashboard", subtitle: `${activeWorkspaceName} · Workspace overview` };
  }, [pathname, activeWorkspaceName, getDocument]);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Pinned Top: Workspace switcher + Quick search */}
      <div className="flex-shrink-0">
        <div className="relative px-4 pt-4 pb-3" ref={workspaceRef}>
          <button
            type="button"
            onClick={() => setWorkspaceMenuOpen((o) => !o)}
            className="flex w-full items-center gap-2.5 rounded-xl px-1.5 py-1.5 text-left transition hover:bg-[rgb(var(--zinc-light))]"
          >
            <Avatar initials={workspaceInitials || "NV"} brand size="sm" shape="rounded" className="h-8 w-8" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-semibold leading-tight ui-text-default">
                {activeWorkspaceName}
              </p>
              <p className="text-[11.5px] ui-text-muted">12 members · Pro</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 flex-shrink-0 ui-text-muted" />
          </button>

          {workspaceMenuOpen && (
            <div className="absolute left-4 right-4 top-[62px] z-40 overflow-hidden rounded-xl border ui-border-muted ui-surface p-1 shadow-lg">
              {["Nova Labs", "Acme Inc"].map((wsName) => (
                <button
                  key={wsName}
                  type="button"
                  onClick={() => {
                    localStorage.setItem("activeWorkspaceName", wsName);
                    setWorkspaceMenuOpen(false);
                    navigate(`/dashboard/${wsName.toLowerCase().replace(/\s+/g, "-")}`);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium ui-text-default hover:bg-[rgb(var(--zinc-light))]"
                >
                  <span>{wsName}</span>
                  {activeWorkspaceName === wsName && (
                    <Check className="h-3.5 w-3.5 text-[rgb(var(--primary-start))]" />
                  )}
                </button>
              ))}
              <div className="my-1 h-px bg-[rgb(var(--form-border-muted))]" />
              <button
                type="button"
                onClick={() => {
                  setWorkspaceMenuOpen(false);
                  navigate("/select-workspace");
                }}
                className="flex w-full items-center rounded-lg px-3 py-2 text-left text-xs ui-text-muted hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
              >
                All workspaces...
              </button>
            </div>
          )}
        </div>

        <div className="px-3 pb-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 w-full items-center justify-between rounded-xl border ui-border-muted ui-surface px-3 text-[13px] ui-text-muted transition hover:border-[rgb(var(--form-border))]"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5" />
              <span>Quick search...</span>
            </span>
            <kbd className="rounded border ui-border-muted bg-[rgb(var(--zinc-light))] px-1.5 py-0.5 text-[10px] font-medium ui-text-muted">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Normal Scrollable Middle: Nav + Channels + Documents */}
      <div className="flex-1 overflow-y-auto px-2.5 pb-4">
        <nav className="space-y-0.5">
          {navItems.map((item) => {
            const active =
              pathname.startsWith(item.match) ||
              (item.match === "/chat" && pathname.startsWith("/messages"));
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex h-9 items-center gap-2.5 rounded-xl px-3 text-[13.5px] transition ${
                  active
                    ? "bg-[#ECEFF8] font-semibold text-[rgb(var(--black))] dark:bg-[rgb(var(--zinc-light))]"
                    : "font-medium text-[rgb(var(--black))]/80 hover:bg-[rgb(var(--zinc-light))]"
                }`}
              >
                <span className={active ? "text-[rgb(var(--black))]" : "ui-text-muted"}>
                  {navIcon(item.label)}
                </span>
                <span className="flex-1">{item.label}</span>
                {item.badge ? <Badge variant="accent">{item.badge}</Badge> : null}
              </Link>
            );
          })}
        </nav>

        {/* Channels */}
        <div className="mt-6 px-1">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider ui-text-muted">
              Channels
            </p>
            <button
              type="button"
              onClick={() => setChannelModalOpen(true)}
              aria-label="Create channel"
              className="rounded p-0.5 ui-text-muted transition hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-0.5">
            {channels.map((ch) => {
              const active = pathname === `/chat/${ch.name}`;
              return (
                <Link
                  key={ch.name}
                  to={`/chat/${ch.name}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex h-8 items-center rounded-lg px-2 text-[13.5px] transition ${
                    active
                      ? "bg-[#ECEFF8] font-medium text-[rgb(var(--black))] dark:bg-[rgb(var(--zinc-light))]"
                      : "text-[rgb(var(--black))]/80 hover:bg-[rgb(var(--zinc-light))]"
                  }`}
                >
                  <span className="mr-2 ui-text-muted">#</span>
                  <span className="flex-1 truncate">{ch.name}</span>
                  {ch.badge ? <Badge variant="neutral">{ch.badge}</Badge> : null}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Documents */}
        <div className="mt-6 px-1">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider ui-text-muted">
              Documents
            </p>
            <button
              type="button"
              onClick={() => setDocModalOpen(true)}
              aria-label="Create document"
              className="rounded p-0.5 ui-text-muted transition hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-0.5">
            {documents.map((doc) => {
              const active =
                pathname === `/documents/${doc.id}` ||
                (pathname === "/documents" && doc.id === "q4-roadmap");
              return (
                <Link
                  key={doc.id}
                  to={`/documents/${doc.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex h-8 items-center gap-2 rounded-lg px-2 text-[13.5px] transition ${
                    active
                      ? "bg-[#ECEFF8] font-medium text-[rgb(var(--black))] dark:bg-[rgb(var(--zinc-light))]"
                      : "text-[rgb(var(--black))]/80 hover:bg-[rgb(var(--zinc-light))]"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 flex-shrink-0 ui-text-muted" />
                  <span className="truncate">{doc.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pinned Bottom: Upgrade card */}
      <div className="flex-shrink-0 p-3">
        <div className="rounded-2xl border border-[rgba(99,102,241,0.16)] bg-[#F1F3FD] p-3.5 dark:border-[rgb(var(--form-border-muted))] dark:bg-[rgb(var(--card))]">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[rgb(var(--primary-start))]" />
            <p className="text-[13px] font-semibold ui-text-default">Upgrade to Business</p>
          </div>
          <p className="mt-1 text-[11.5px] leading-4 ui-text-muted">
            Unlock unlimited collaborators and advanced AI features.
          </p>
          <button
            type="button"
            onClick={() => navigate("/settings/billing")}
            className="mt-3 h-8 w-full rounded-xl ui-gradient text-[12.5px] font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="flex min-h-screen ui-page-bg ui-text-default"
      style={{ fontFamily: "var(--font-base)" }}
    >
      {/* Desktop Sidebar */}
      <aside className="hidden w-[244px] flex-shrink-0 border-r ui-border-muted ui-sidebar-bg lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="h-full w-[252px] border-r ui-border-muted ui-sidebar-bg"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[64px] items-center justify-between border-b ui-border-muted ui-surface px-5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="rounded-lg p-1.5 ui-text-muted hover:bg-[rgb(var(--zinc-light))] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold leading-tight ui-text-default">
                {meta.title}
              </p>
              <p className="truncate text-[12px] ui-text-muted">{meta.subtitle}</p>
            </div>
          </div>

          <label className="mx-6 hidden h-9 max-w-[400px] flex-1 items-center rounded-xl border ui-border-muted bg-[rgb(var(--zinc-light))] px-3 text-[13px] ui-text-muted focus-within:border-[rgb(var(--form-border-focus))] focus-within:bg-[rgb(var(--card))] md:flex">
            <Search className="mr-2 h-3.5 w-3.5 shrink-0" />
            <input
              type="search"
              aria-label="Search workspace"
              value={workspaceSearch}
              onChange={(e) => setWorkspaceSearch(e.target.value)}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search workspace, people, files..."
              className="w-full bg-transparent text-[13px] text-[rgb(var(--black))] outline-none placeholder:text-[rgb(var(--muted-text))]"
            />
            <kbd className="ml-2 rounded border ui-border-muted ui-surface px-1.5 py-0.5 text-[10px] font-medium ui-text-muted">
              ⌘K
            </kbd>
          </label>

          <div className="flex items-center gap-2.5">
            <div className="relative mr-1 hidden items-center sm:flex">
              <div className="flex -space-x-2">
                {topMembers.map((m) => (
                  <Avatar
                    key={m.initial}
                    initials={m.initial}
                    color={m.bg}
                    size="sm"
                    className="rounded-full ring-2 ring-[rgb(var(--card))]"
                  />
                ))}
                <div className="grid h-7 w-7 place-items-center rounded-full border-2 border-[rgb(var(--card))] bg-[rgb(var(--zinc-light))] text-[10px] font-semibold ui-text-muted">
                  +8
                </div>
              </div>
              <span className="absolute -bottom-0.5 right-6 h-2 w-2 rounded-full border border-[rgb(var(--card))] bg-emerald-500" />
            </div>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => navigate("/inbox")}
              aria-label="Notifications"
              className="relative flex h-8 w-8 items-center justify-center rounded-full ui-text-muted transition hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[rgb(var(--primary-start))]" />
            </button>

            <button
              type="button"
              onClick={() => setInviteOpen(true)}
              className="h-8 rounded-xl ui-gradient px-3.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              + Invite
            </button>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-label="Profile menu"
                className="rounded-full transition hover:opacity-95"
              >
                <Avatar initials="AK" brand size="sm" className="h-8 w-8" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border ui-border-muted ui-surface p-1 shadow-lg">
                  <div className="border-b ui-border-muted px-3 py-2">
                    <p className="text-xs font-semibold ui-text-default">Alex Kim</p>
                    <p className="text-[11px] ui-text-muted">alex@nova.com</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/settings");
                    }}
                    className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-[13px] ui-text-default hover:bg-[rgb(var(--zinc-light))]"
                  >
                    <User className="h-3.5 w-3.5 ui-text-muted" />
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/settings/workspace");
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-[13px] ui-text-default hover:bg-[rgb(var(--zinc-light))]"
                  >
                    <Settings className="h-3.5 w-3.5 ui-text-muted" />
                    Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                      navigate("/login");
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-[13px] text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>

      <InviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
      <CreateChannelModal
        open={channelModalOpen}
        onClose={() => setChannelModalOpen(false)}
        onCreate={(chName) => {
          if (!channels.some((c) => c.name === chName)) {
            setChannels([...channels, { name: chName, badge: null }]);
          }
          navigate(`/chat/${chName}`);
        }}
      />
      <CreateDocumentModal
        open={docModalOpen}
        onClose={() => setDocModalOpen(false)}
        onCreate={(title, category) => {
          const created = createDocument(title, category);
          navigate(`/documents/${created.id}`);
        }}
      />
      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        channels={channels}
      />
    </div>
  );
}
