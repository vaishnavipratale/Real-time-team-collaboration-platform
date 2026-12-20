import { createContext, useContext } from "react";

export type WorkstreamStatus = "On track" | "At risk" | "Planning";

export interface DocumentWorkstream {
  id: string;
  name: string;
  owner: string;
  status: WorkstreamStatus;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: string;
  intro: string;
  goals: string[];
  workstreams: DocumentWorkstream[];
  starred?: boolean;
  lastEditedBy: string;
  lastEditedTime: string;
}

export interface DocumentsContextType {
  documents: DocumentItem[];
  getDocument: (docId: string) => DocumentItem;
  updateDocument: (docId: string, patch: Partial<DocumentItem>) => void;
  createDocument: (title: string, category?: string) => DocumentItem;
}

export const DocumentsContext = createContext<DocumentsContextType | undefined>(
  undefined
);

export function useDocuments(): DocumentsContextType {
  const ctx = useContext(DocumentsContext);
  if (!ctx) {
    throw new Error("useDocuments must be used within a DocumentsProvider");
  }
  return ctx;
}

