import { useState } from "react";

export default function Workspace() {
  const [name, setName] = useState("Nova Labs");
  const [url, setUrl] = useState("nova.app/labs");

  return (
    <div className="ui-surface rounded-2xl border ui-border-muted p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
      <p className="mb-5 text-[15px] font-semibold ui-text-default">
        Workspace details
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-medium ui-text-default">
            Workspace name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="ui-input h-10 rounded-xl text-[13.5px]"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-medium ui-text-default">
            URL
          </span>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="ui-input h-10 rounded-xl text-[13.5px]"
          />
        </label>
      </div>
    </div>
  );
}
