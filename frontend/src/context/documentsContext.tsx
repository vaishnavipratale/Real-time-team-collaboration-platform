import { useState, type ReactNode } from "react";
import {
  DocumentsContext,
  type DocumentItem,
} from "./documentsStore";

const initialDocuments: DocumentItem[] = [
  {
    id: "q4-roadmap",
    title: "Q4 Roadmap",
    category: "Engineering",
    intro:
      "Our north star this quarter is delivering an end-to-end real-time collaboration experience that feels indistinguishable from working in the same room.",
    goals: [
      "Ship live cursors and presence to 100% of workspaces.",
      "Reduce p99 message latency to < 80ms globally.",
      "Launch the document AI assistant in private beta.",
    ],
    workstreams: [
      { id: "ws-1", name: "Realtime infra", owner: "Owner · Jordan", status: "On track" },
      { id: "ws-2", name: "Editor v3", owner: "Owner · Maya", status: "At risk" },
      { id: "ws-3", name: "AI Assist", owner: "Owner · Sam", status: "On track" },
      { id: "ws-4", name: "Mobile parity", owner: "Owner · Riya", status: "Planning" },
    ],
    starred: false,
    lastEditedBy: "Maya",
    lastEditedTime: "just now",
  },
  {
    id: "brand-guidelines",
    title: "Brand Guidelines",
    category: "Design",
    intro:
      "Our north star this quarter is delivering an end-to-end real-time collaboration experience that feels indistinguishable from working in the same room.",
    goals: [
      "Ship live cursors and presence to 100% of workspaces.",
      "Reduce p99 message latency to < 80ms globally.",
      "Launch the document AI assistant in private beta.",
    ],
    workstreams: [
      { id: "ws-1", name: "Realtime infra", owner: "Owner · Jordan", status: "On track" },
      { id: "ws-2", name: "Editor v3", owner: "Owner · Maya", status: "At risk" },
      { id: "ws-3", name: "AI Assist", owner: "Owner · Sam", status: "On track" },
      { id: "ws-4", name: "Mobile parity", owner: "Owner · Riya", status: "Planning" },
    ],
    starred: true,
    lastEditedBy: "Maya",
    lastEditedTime: "just now",
  },
  {
    id: "engineering-wiki",
    title: "Engineering Wiki",
    category: "Engineering",
    intro:
      "Architecture overview, WebSocket gateway conventions, CRDT synchronization, and deployment runbooks for Nova services.",
    goals: [
      "Standardize NestJS WebSocket room authorization across clusters.",
      "Document Redis pub/sub scaling and failover procedures.",
      "Keep p99 API response latency under 60ms across regions.",
    ],
    workstreams: [
      { id: "ws-5", name: "Gateway cluster", owner: "Owner · Jordan", status: "On track" },
      { id: "ws-6", name: "CRDT persistence", owner: "Owner · Sam", status: "On track" },
    ],
    starred: false,
    lastEditedBy: "Jordan",
    lastEditedTime: "12m ago",
  },
  {
    id: "onboarding-playbook",
    title: "Onboarding Playbook",
    category: "People",
    intro:
      "Everything a new teammate needs during week one — workspace setup, rituals, engineering access, and key contacts.",
    goals: [
      "Help every new hire ship their first PR within 48 hours.",
      "Ensure workspace permissions and security checks are automated.",
    ],
    workstreams: [
      { id: "ws-7", name: "Starter checklist", owner: "Owner · Riya", status: "On track" },
      { id: "ws-8", name: "Role templates", owner: "Owner · Alex", status: "Planning" },
    ],
    starred: false,
    lastEditedBy: "Riya",
    lastEditedTime: "1h ago",
  },
];

export function DocumentsProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);

  const getDocument = (docId: string) =>
    documents.find((d) => d.id === docId) ?? documents[0];

  const updateDocument = (docId: string, patch: Partial<DocumentItem>) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? { ...doc, ...patch, lastEditedBy: "Alex", lastEditedTime: "just now" }
          : doc
      )
    );
  };

  const createDocument = (title: string, category = "General") => {
    const cleanTitle = title.trim() || "Untitled Document";
    const baseSlug = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const uniqueId = documents.some((d) => d.id === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug || `doc-${Date.now()}`;

    const created: DocumentItem = {
      id: uniqueId,
      title: cleanTitle,
      category,
      intro: "Start typing to collaborate with your team in real time...",
      goals: ["Add your first goal or milestone here."],
      workstreams: [
        {
          id: `ws-${Date.now()}`,
          name: "Initial sprint",
          owner: "Owner · Alex",
          status: "Planning",
        },
      ],
      starred: false,
      lastEditedBy: "Alex",
      lastEditedTime: "just now",
    };
    setDocuments((prev) => [...prev, created]);
    return created;
  };

  return (
    <DocumentsContext.Provider
      value={{ documents, getDocument, updateDocument, createDocument }}
    >
      {children}
    </DocumentsContext.Provider>
  );
}
