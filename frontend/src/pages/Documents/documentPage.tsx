import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Bold,
  CloudCheck,
  Code,
  History,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Quote,
  Share2,
  Star,
  Underline,
  X,
} from "lucide-react";
import { Avatar, Badge } from "@components/component";
import { useDocuments, type WorkstreamStatus } from "@context/documentsStore";

const collaborators = [
  { initials: "MC", color: "#8b5cf6" },
  { initials: "JL", color: "#f59e0b" },
  { initials: "AK", color: "#10b981" },
];

const statusOrder: WorkstreamStatus[] = ["On track", "At risk", "Planning"];

const statusBadgeVariant = (status: WorkstreamStatus) => {
  if (status === "On track") return "success" as const;
  if (status === "At risk") return "warning" as const;
  return "info" as const;
};

const initialComments = [
  {
    id: "c1",
    author: "Maya Chen",
    initials: "MC",
    color: "#8b5cf6",
    time: "14m ago",
    text: "@alex — can you review the AI Assist workstream?",
  },
  {
    id: "c2",
    author: "Jordan Lee",
    initials: "JL",
    color: "#f59e0b",
    time: "1h ago",
    text: "WebSocket sync latency is down to 42ms p99 in staging.",
  },
];

export default function DocumentPage() {
  const { docId = "q4-roadmap" } = useParams();
  const { getDocument, updateDocument } = useDocuments();
  const current = getDocument(docId);

  const [saveState, setSaveState] = useState<"saved" | "saving">("saved");
  const [copiedShare, setCopiedShare] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showVersions, setShowVersions] = useState(false);
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (introRef.current && introRef.current.innerText !== current.intro) {
      introRef.current.innerText = current.intro;
    }
    // Sync DOM intro text only when switching active document
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.id]);

  const markSaving = () => {
    setSaveState("saving");
    window.setTimeout(() => setSaveState("saved"), 450);
  };

  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    if (introRef.current) {
      markSaving();
      updateDocument(current.id, { intro: introRef.current.innerText });
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      {
        id: String(Date.now()),
        author: "Alex Kim",
        initials: "AK",
        color: "#10b981",
        time: "just now",
        text: newComment.trim(),
      },
    ]);
    setNewComment("");
  };

  return (
    <div className="relative flex min-h-[calc(100vh-64px)] flex-col ui-surface">
      {/* Toolbar */}
      <div className="sticky top-[64px] z-10 flex min-h-12 flex-wrap items-center justify-between gap-3 border-b ui-border-muted ui-surface px-6 py-1.5">
        <div className="flex flex-wrap items-center gap-1 ui-text-muted">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("formatBlock", "H2")}
            className="rounded-lg px-2 py-1 text-[13px] font-semibold hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            H1
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("bold")}
            aria-label="Bold"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("italic")}
            aria-label="Italic"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("underline")}
            aria-label="Underline"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Underline className="h-3.5 w-3.5" />
          </button>

          <span className="mx-1.5 h-4 w-px bg-[rgb(var(--form-border-muted))]" />

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("insertUnorderedList")}
            aria-label="Bulleted list"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <List className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("insertOrderedList")}
            aria-label="Numbered list"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <ListOrdered className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("formatBlock", "BLOCKQUOTE")}
            aria-label="Quote"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Quote className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("formatBlock", "PRE")}
            aria-label="Code block"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Code className="h-3.5 w-3.5" />
          </button>

          <span className="mx-1.5 h-4 w-px bg-[rgb(var(--form-border-muted))]" />

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormat("createLink", "https://nova.app")}
            aria-label="Insert link"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Link2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Insert image"
            className="rounded-lg p-1.5 hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
          </button>

          <span className="ml-2 hidden items-center gap-1.5 text-[11.5px] ui-text-muted sm:inline-flex">
            <CloudCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>{saveState === "saving" ? "Saving..." : "All changes saved"}</span>
          </span>
        </div>

        <div className="relative flex items-center gap-3">
          <div className="hidden -space-x-1.5 sm:flex">
            {collaborators.map((c) => (
              <Avatar
                key={c.initials}
                initials={c.initials}
                color={c.color}
                size="xs"
                className="rounded-full ring-2 ring-[rgb(var(--card))]"
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShowVersions((v) => !v);
              setShowComments(false);
            }}
            className="hidden items-center gap-1.5 rounded-lg px-2 py-1 text-[12px] font-medium ui-text-muted hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))] sm:inline-flex"
          >
            <History className="h-3.5 w-3.5" />
            <span>Versions</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowComments((c) => !c);
              setShowVersions(false);
            }}
            aria-label="Comments"
            className="relative rounded-lg p-1.5 ui-text-muted hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <MessageSquare className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-[rgb(var(--primary-start))] text-[9px] font-bold text-white">
              {comments.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => updateDocument(current.id, { starred: !current.starred })}
            aria-label="Star document"
            className="rounded-lg p-1.5 ui-text-muted hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <Star
              className={`h-4 w-4 ${current.starred ? "fill-amber-400 text-amber-400" : ""}`}
            />
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border ui-border-muted ui-surface px-3 text-[12.5px] font-medium ui-text-default transition hover:bg-[rgb(var(--zinc-light))]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{copiedShare ? "Copied" : "Share"}</span>
          </button>

          <button
            type="button"
            aria-label="More options"
            className="rounded-lg p-1.5 ui-text-muted hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>

          {showVersions && (
            <div className="absolute right-0 top-10 z-20 w-64 rounded-2xl border ui-border-muted ui-surface p-3 shadow-xl">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold ui-text-default">Version history</p>
                <button
                  type="button"
                  onClick={() => setShowVersions(false)}
                  className="ui-text-muted hover:text-[rgb(var(--black))]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="rounded-xl bg-[rgb(var(--zinc-light))] p-2.5">
                  <p className="font-semibold ui-text-default">Current version</p>
                  <p className="ui-text-muted">Edited by {current.lastEditedBy} · {current.lastEditedTime}</p>
                </div>
                <div className="rounded-xl p-2.5 hover:bg-[rgb(var(--zinc-light))]">
                  <p className="font-medium ui-text-default">v1.2 — Added workstreams</p>
                  <p className="ui-text-muted">Jordan Lee · 2 hours ago</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Document body + Optional Comments Drawer */}
      <div className="flex flex-1">
        <div className="flex-1 px-6 py-10">
          <div className="mx-auto max-w-[720px]">
            <p className="flex items-center gap-1.5 text-[12px] ui-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>
                Last edited by {current.lastEditedBy} · {current.lastEditedTime} · Auto-saved
              </span>
            </p>

            {/* Editable Title */}
            <input
              type="text"
              value={current.title}
              aria-label="Document title"
              onChange={(e) => {
                markSaving();
                updateDocument(current.id, { title: e.target.value });
              }}
              className="mt-3 -mx-1.5 w-[calc(100%+12px)] rounded-md bg-transparent px-1.5 py-0.5 text-[36px] font-bold leading-tight tracking-tight ui-text-default outline-none focus:ring-[1.5px] focus:ring-[rgb(var(--black))]"
            />

            {/* Editable Intro Paragraph */}
            <div
              ref={introRef}
              contentEditable
              suppressContentEditableWarning
              role="textbox"
              aria-label="Document introduction"
              onInput={(e) => {
                markSaving();
                updateDocument(current.id, {
                  intro: e.currentTarget.innerText,
                });
              }}
              className="mt-3 -mx-1.5 rounded-md px-1.5 py-1 text-[15px] leading-relaxed ui-text-muted outline-none focus:text-[rgb(var(--black))] focus:ring-[1.5px] focus:ring-[rgb(var(--black))]"
            />

            <h2 className="mt-9 flex items-center gap-2 text-[22px] font-bold ui-text-default">
              <span>🎯</span>
              <span>Goals</span>
              <span className="ml-1 text-[12px] font-medium text-[#8b5cf6]">
                | Maya
              </span>
            </h2>

            {/* Editable Goals */}
            <ul className="mt-3.5 space-y-2 text-[14.5px] leading-relaxed ui-text-default">
              {current.goals.map((goal, idx) => (
                <li key={idx} className="group flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[rgb(var(--primary-start))]" />
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => {
                      markSaving();
                      const nextGoals = [...current.goals];
                      nextGoals[idx] = e.target.value;
                      updateDocument(current.id, { goals: nextGoals });
                    }}
                    className="-mx-1.5 flex-1 rounded-md bg-transparent px-1.5 py-0.5 text-[14.5px] ui-text-default outline-none focus:ring-[1.5px] focus:ring-[rgb(var(--black))]"
                  />
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                markSaving();
                updateDocument(current.id, {
                  goals: [...current.goals, "New goal..."],
                });
              }}
              className="mt-2 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium ui-text-muted transition hover:bg-[rgb(var(--zinc-light))] hover:text-[rgb(var(--black))]"
            >
              <Plus className="h-3 w-3" /> Add goal
            </button>

            <h2 className="mt-9 flex items-center gap-2 text-[22px] font-bold ui-text-default">
              <span>📦</span>
              <span>Workstreams</span>
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {current.workstreams.map((ws) => (
                <div
                  key={ws.id}
                  className="rounded-2xl border ui-border-muted ui-surface p-4 shadow-[0_1px_4px_rgba(15,23,42,0.02)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={ws.name}
                      onChange={(e) => {
                        markSaving();
                        const nextWs = current.workstreams.map((item) =>
                          item.id === ws.id ? { ...item, name: e.target.value } : item
                        );
                        updateDocument(current.id, { workstreams: nextWs });
                      }}
                      className="min-w-0 flex-1 rounded bg-transparent text-[14.5px] font-semibold ui-text-default outline-none focus:ring-1 focus:ring-[rgb(var(--form-border-focus))]"
                    />
                    <button
                      type="button"
                      title="Click to cycle status"
                      onClick={() => {
                        markSaving();
                        const nextStatus =
                          statusOrder[
                            (statusOrder.indexOf(ws.status) + 1) % statusOrder.length
                          ];
                        const nextWs = current.workstreams.map((item) =>
                          item.id === ws.id ? { ...item, status: nextStatus } : item
                        );
                        updateDocument(current.id, { workstreams: nextWs });
                      }}
                    >
                      <Badge variant={statusBadgeVariant(ws.status)}>{ws.status}</Badge>
                    </button>
                  </div>
                  <p className="mt-1 text-[12.5px] ui-text-muted">{ws.owner}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comments side drawer */}
        {showComments && (
          <aside className="w-[300px] flex-shrink-0 border-l ui-border-muted ui-surface p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[13.5px] font-semibold ui-text-default">
                Comments ({comments.length})
              </p>
              <button
                type="button"
                onClick={() => setShowComments(false)}
                className="rounded p-1 ui-text-muted hover:bg-[rgb(var(--zinc-light))]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-3.5">
              {comments.map((c) => (
                <div key={c.id} className="rounded-xl border ui-border-muted p-3">
                  <div className="flex items-center gap-2">
                    <Avatar initials={c.initials} color={c.color} size="xs" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold ui-text-default">
                        {c.author}
                      </p>
                      <p className="text-[10.5px] ui-text-muted">{c.time}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed ui-text-default">{c.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddComment} className="mt-4 space-y-2">
              <textarea
                rows={2}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="ui-input rounded-xl text-xs"
              />
              <button
                type="submit"
                className="h-8 w-full rounded-xl ui-gradient text-xs font-semibold text-white"
              >
                Comment
              </button>
            </form>
          </aside>
        )}
      </div>
    </div>
  );
}
