import { Link, useParams } from "react-router-dom";
import Profile from "./profile";
import Workspace from "./workspace";
import Members from "./members";
import Roles from "./roles";
import Billing from "./billing";

const tabs = ["profile", "workspace", "members", "roles", "billing"] as const;
type TabType = (typeof tabs)[number];

function tabLabel(t: TabType) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export default function SettingsPage() {
  const { tab } = useParams();
  const active = (
    tabs.includes((tab as TabType) ?? "profile") ? (tab as TabType) : "profile"
  ) as TabType;

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-6 sm:px-8">
      <div className="border-b ui-border-muted">
        <div className="flex gap-7 overflow-x-auto">
          {tabs.map((t) => {
            const isActive = active === t;
            return (
              <Link
                key={t}
                to={t === "profile" ? "/settings" : `/settings/${t}`}
                className={`whitespace-nowrap pb-3 text-[13.5px] font-medium transition ${
                  isActive
                    ? "border-b-2 border-[rgb(var(--primary-start))] font-semibold ui-text-default"
                    : "ui-text-muted hover:text-[rgb(var(--black))]"
                }`}
              >
                {tabLabel(t)}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="pt-6">
        {active === "profile" ? <Profile /> : null}
        {active === "workspace" ? <Workspace /> : null}
        {active === "members" ? <Members /> : null}
        {active === "roles" ? <Roles /> : null}
        {active === "billing" ? <Billing /> : null}
      </div>
    </div>
  );
}
