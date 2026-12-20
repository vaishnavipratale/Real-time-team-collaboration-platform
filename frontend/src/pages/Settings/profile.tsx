import { useState } from "react";
import { Avatar } from "@components/component";

export default function Profile() {
  const [fullName, setFullName] = useState("Alex Kim");
  const [displayName, setDisplayName] = useState("alex");
  const [email, setEmail] = useState("alex@nova.com");
  const [title, setTitle] = useState("Head of Product");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form
      onSubmit={handleSave}
      className="ui-surface rounded-2xl border ui-border-muted p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
    >
      <p className="text-[15px] font-semibold ui-text-default">Your profile</p>
      <p className="mt-0.5 text-[12.5px] ui-text-muted">
        This information is visible to your teammates.
      </p>

      <div className="mt-6 flex items-center gap-4">
        <Avatar initials="AK" brand size="lg" />
        <div>
          <button
            type="button"
            className="h-9 rounded-xl border ui-border-muted ui-surface px-4 text-[12.5px] font-medium ui-text-default transition hover:bg-[rgb(var(--zinc-light))]"
          >
            Upload avatar
          </button>
          <p className="mt-1.5 text-[11.5px] ui-text-muted">PNG or JPG, max 2MB.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-medium ui-text-default">
            Full name
          </span>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="ui-input h-10 rounded-xl text-[13.5px]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-medium ui-text-default">
            Display name
          </span>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="ui-input h-10 rounded-xl text-[13.5px]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-medium ui-text-default">
            Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="ui-input h-10 rounded-xl text-[13.5px]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-medium ui-text-default">
            Title
          </span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="ui-input h-10 rounded-xl text-[13.5px]"
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="h-9 rounded-xl ui-gradient px-5 text-[13px] font-semibold text-white shadow-sm transition hover:opacity-95"
        >
          {saved ? "Saved!" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
