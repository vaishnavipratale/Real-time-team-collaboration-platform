import { Badge } from "@components/component";

const roles = [
  {
    name: "Owner",
    desc: "Full access to billing, settings and members.",
    count: "1 member",
    perms: ["Read", "Write", "Invite", "Billing"],
  },
  {
    name: "Admin",
    desc: "Can manage members, channels and documents.",
    count: "2 members",
    perms: ["Read", "Write", "Invite"],
  },
  {
    name: "Member",
    desc: "Can create and collaborate on content.",
    count: "9 members",
    perms: ["Read", "Write"],
  },
  {
    name: "Guest",
    desc: "Limited to specific channels and docs.",
    count: "3 members",
    perms: ["Read"],
  },
];

export default function Roles() {
  return (
    <div className="ui-surface rounded-2xl border ui-border-muted p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
      <p className="text-[15px] font-semibold ui-text-default">Roles &amp; permissions</p>
      <p className="mt-0.5 mb-5 text-[12.5px] ui-text-muted">
        Configure what each role can do across the workspace.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {roles.map((r) => (
          <div key={r.name} className="rounded-2xl border ui-border-muted p-4">
            <div className="flex items-center justify-between">
              <p className="text-[14.5px] font-semibold ui-text-default">{r.name}</p>
              <p className="text-[12px] ui-text-muted">{r.count}</p>
            </div>
            <p className="mt-1 text-[12.5px] ui-text-muted">{r.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {r.perms.map((p) => (
                <Badge key={p} variant="accent" pill className="border ui-border-muted font-medium">
                  {p}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
