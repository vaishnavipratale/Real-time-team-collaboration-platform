import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Avatar } from "@components/component";

const initialMembers = [
  { initials: "AK", color: "#10b981", name: "Alex Kim", email: "alex@nova.com", role: "Owner" },
  { initials: "MC", color: "#8b5cf6", name: "Maya Chen", email: "maya@nova.com", role: "Admin" },
  { initials: "JL", color: "#f59e0b", name: "Jordan Lee", email: "jordan@nova.com", role: "Member" },
];

export default function Members() {
  const [members, setMembers] = useState(initialMembers);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Member");

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    const localPart = inviteEmail.split("@")[0] || "New User";
    const initials = localPart.slice(0, 2).toUpperCase();
    setMembers([
      ...members,
      {
        initials,
        color: "#0ea5e9",
        name: localPart,
        email: inviteEmail.trim(),
        role: inviteRole,
      },
    ]);
    setInviteEmail("");
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleInvite}
        className="ui-surface rounded-2xl border ui-border-muted p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
      >
        <p className="text-[15px] font-semibold ui-text-default">Invite members</p>
        <p className="mt-0.5 mb-4 text-[12.5px] ui-text-muted">
          Send an invite link or add by email.
        </p>
        <div className="flex flex-wrap gap-2">
          <input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="teammate@company.com"
            className="ui-input h-10 flex-1 min-w-[200px] rounded-xl text-[13.5px]"
          />
          <div className="relative">
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
              className="ui-input h-10 appearance-none rounded-xl pr-8 text-[13px]"
            >
              <option>Member</option>
              <option>Admin</option>
              <option>Guest</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ui-text-muted" />
          </div>
          <button
            type="submit"
            className="h-10 rounded-xl ui-gradient px-5 text-[13px] font-semibold text-white shadow-sm hover:opacity-95"
          >
            + Invite
          </button>
        </div>
      </form>

      <div className="ui-surface rounded-2xl border ui-border-muted p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
        <p className="text-[15px] font-semibold ui-text-default">Members</p>
        <p className="mt-0.5 mb-4 text-[12.5px] ui-text-muted">
          {members.length} people in this workspace
        </p>
        <div className="overflow-hidden rounded-2xl border ui-border-muted divide-y ui-border-muted">
          {members.map((m) => (
            <div key={m.email} className="flex items-center gap-3.5 px-4 py-3.5">
              <Avatar initials={m.initials} color={m.color} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] font-semibold ui-text-default">
                  {m.name}
                </p>
                <p className="truncate text-[12px] ui-text-muted">{m.email}</p>
              </div>
              <div className="relative">
                <select
                  value={m.role}
                  onChange={(e) => {
                    const nextRole = e.target.value;
                    setMembers((prev) =>
                      prev.map((item) =>
                        item.email === m.email ? { ...item, role: nextRole } : item
                      )
                    );
                  }}
                  className="h-8 appearance-none rounded-lg border ui-border-muted ui-surface pl-3 pr-7 text-[12.5px] font-medium ui-text-default outline-none"
                >
                  <option>Owner</option>
                  <option>Admin</option>
                  <option>Member</option>
                  <option>Guest</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 ui-text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
