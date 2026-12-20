import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Users,
} from "lucide-react";
import { Avatar, Badge, Modal } from "@components/component";

const stats = [
  { title: "Active members", value: "24", badge: "+3", icon: Users },
  { title: "Open documents", value: "128", badge: "+12", icon: FileText },
  { title: "Messages today", value: "1,284", badge: "+18%", icon: MessageSquare },
  { title: "Tasks completed", value: "92%", badge: "+4%", icon: CheckCircle2 },
];

const activities = [
  {
    initials: "MC",
    actor: "Maya Chen",
    verb: "edited",
    target: "Q4 Roadmap",
    time: "2m ago",
    color: "#a855f7",
  },
  {
    initials: "JL",
    actor: "Jordan Lee",
    verb: "commented in",
    target: "#engineering",
    time: "8m ago",
    color: "#f97316",
  },
  {
    initials: "SP",
    actor: "Sam Patel",
    verb: "shared",
    target: "Brand Guidelines.pdf",
    time: "21m ago",
    color: "#0ea5e9",
  },
  {
    initials: "RD",
    actor: "Riya Das",
    verb: "completed",
    target: "Auth refactor",
    time: "1h ago",
    color: "#f43f5e",
  },
  {
    initials: "AK",
    actor: "Alex Kim",
    verb: "created channel",
    target: "#design-system",
    time: "3h ago",
    color: "#10b981",
  },
];

const teamMembers = [
  {
    initials: "AK",
    name: "Alex Kim",
    role: "Product",
    statusLabel: "Online",
    status: "online" as const,
    color: "#10b981",
    chatTo: "/chat/general",
  },
  {
    initials: "MC",
    name: "Maya Chen",
    role: "Design",
    statusLabel: "Online",
    status: "online" as const,
    color: "#8b5cf6",
    chatTo: "/chat/dm-maya",
  },
  {
    initials: "JL",
    name: "Jordan Lee",
    role: "Engineering",
    statusLabel: "Busy",
    status: "busy" as const,
    color: "#f59e0b",
    chatTo: "/chat/dm-jordan",
  },
  {
    initials: "SP",
    name: "Sam Patel",
    role: "Engineering",
    statusLabel: "Online",
    status: "online" as const,
    color: "#0ea5e9",
    chatTo: "/chat/dm-sam",
  },
  {
    initials: "RD",
    name: "Riya Das",
    role: "Operations",
    statusLabel: "Away",
    status: "away" as const,
    color: "#f43f5e",
    chatTo: "/chat/general",
  },
];

const initialProjects = [
  {
    name: "Mobile App v2",
    progress: 72,
    due: "Due Nov 12",
    members: ["A", "B", "C", "D", "E", "F"],
  },
  {
    name: "Marketing Site",
    progress: 38,
    due: "Due Nov 28",
    members: ["A", "B", "C", "D"],
  },
  {
    name: "Onboarding Flow",
    progress: 91,
    due: "Due Nov 6",
    members: ["A", "B", "C"],
  },
];

const periods = ["This week", "This month", "Today"] as const;

export default function DashboardPage() {
  const navigate = useNavigate();
  const [periodIdx, setPeriodIdx] = useState(0);
  const [projects, setProjects] = useState(initialProjects);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDue, setNewProjectDue] = useState("Due Dec 10");

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    setProjects([
      {
        name: newProjectName.trim(),
        progress: 15,
        due: newProjectDue.trim() || "Due Dec 10",
        members: ["A", "M", "J"],
      },
      ...projects,
    ]);
    setNewProjectName("");
    setProjectModalOpen(false);
  };

  return (
    <div className="mx-auto flex max-w-[1320px] flex-col gap-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold leading-tight tracking-tight ui-text-default">
            Good morning, Alex 👋
          </h1>
          <p className="mt-1 text-[13.5px] ui-text-muted">
            Here&apos;s what&apos;s happening across your team today.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPeriodIdx((i) => (i + 1) % periods.length)}
            className="h-9 rounded-xl border ui-border-muted ui-surface px-4 text-[13px] font-medium ui-text-default transition hover:bg-[rgb(var(--zinc-light))]"
          >
            {periods[periodIdx]}
          </button>
          <button
            type="button"
            onClick={() => setProjectModalOpen(true)}
            className="h-9 rounded-xl ui-gradient px-4 text-[13px] font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            New project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              className="ui-surface rounded-2xl border ui-border-muted p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-[rgb(var(--zinc-light))] ui-text-muted">
                  <Icon className="h-4 w-4" />
                </div>
                <Badge variant="success" pill>
                  {s.badge}
                </Badge>
              </div>
              <p className="mt-4 text-[28px] font-bold leading-none tracking-tight ui-text-default">
                {s.value}
              </p>
              <p className="mt-2 text-[13px] ui-text-muted">{s.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_340px]">
        <div className="ui-surface overflow-hidden rounded-2xl border ui-border-muted shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between border-b ui-border-muted px-5 py-4">
            <div>
              <p className="text-[15px] font-semibold ui-text-default">Recent activity</p>
              <p className="mt-0.5 text-[12px] ui-text-muted">Live across your workspace</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          <div>
            {activities.map((item) => (
              <div
                key={`${item.actor}-${item.target}`}
                className="flex items-center gap-3.5 border-b ui-border-muted px-5 py-3.5 last:border-b-0"
              >
                <Avatar initials={item.initials} color={item.color} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] ui-text-default">
                    <span className="font-semibold">{item.actor}</span>{" "}
                    <span className="ui-text-muted">{item.verb}</span>{" "}
                    <span className="font-semibold">{item.target}</span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] ui-text-muted">
                    <Clock className="h-3 w-3" />
                    <span>{item.time}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ui-surface rounded-2xl border ui-border-muted p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[15px] font-semibold ui-text-default">Team online</p>
            <span className="text-[12px] ui-text-muted">3 online</span>
          </div>
          <div className="space-y-3.5">
            {teamMembers.map((member) => (
              <div key={member.name} className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar
                    initials={member.initials}
                    color={member.color}
                    size="md"
                    status={member.status}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-medium ui-text-default">
                      {member.name}
                    </p>
                    <p className="truncate text-[11.5px] ui-text-muted">
                      {member.role} · {member.statusLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(member.chatTo)}
                  className="flex-shrink-0 text-[12px] font-medium ui-text-muted transition hover:text-[rgb(var(--black))]"
                >
                  Message
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ui-surface rounded-2xl border ui-border-muted p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[15px] font-semibold ui-text-default">Active projects</p>
            <p className="mt-0.5 text-[12px] ui-text-muted">
              {projects.length} in progress this sprint
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/documents/q4-roadmap")}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[rgb(var(--primary-start))] hover:opacity-80"
          >
            <span>View all</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.name}
              className="rounded-2xl border ui-border-muted p-4 transition hover:border-[rgb(var(--form-border))]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold ui-text-default">{project.name}</p>
                <Activity className="h-4 w-4 ui-text-muted" />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] ui-text-muted">
                <span>{project.progress}% complete</span>
                <span>{project.due}</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[rgb(var(--zinc-light))]">
                <div
                  className="h-full rounded-full bg-[#0ea5e9]"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between">
                <div className="flex -space-x-1">
                  {project.members.map((m) => (
                    <span
                      key={m}
                      className="grid h-6 w-6 place-items-center rounded-full border border-[rgb(var(--card))] bg-[rgb(var(--zinc-light))] text-[10px] font-semibold ui-text-muted"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/documents/q4-roadmap")}
                  className="inline-flex items-center gap-1 text-[12px] font-medium ui-text-muted transition hover:text-[rgb(var(--black))]"
                >
                  <span>Open</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        maxWidthClass="max-w-[420px]"
        title="New project"
        subtitle="Add a project sprint to track progress with your team."
      >
        <form onSubmit={handleAddProject} className="space-y-3.5">
          <label className="block">
            <span className="text-xs font-semibold ui-text-default">Project name</span>
            <input
              autoFocus
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="e.g. Design System v3"
              className="ui-input mt-1.5 h-10 rounded-xl"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold ui-text-default">Target date</span>
            <input
              value={newProjectDue}
              onChange={(e) => setNewProjectDue(e.target.value)}
              placeholder="Due Dec 10"
              className="ui-input mt-1.5 h-10 rounded-xl"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setProjectModalOpen(false)}
              className="h-9 rounded-xl border ui-border ui-surface px-4 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded-xl ui-gradient px-4 text-xs font-semibold text-white"
            >
              Create project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
