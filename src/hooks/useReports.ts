// src/hooks/useReports.ts
export type ThreatLevel = "low" | "medium" | "high" | "critical";

export type LinkSafety = {
  safetyLevel: "safe" | "suspicious" | "dangerous";
  warnings: string[];
};

export type ReportEntry = {
  id: string;
  createdAt: number;

  messagePreview: string;
  fullMessage: string;

  url?: string;
  domain?: string;

  riskScore: number;
  threatLevel: ThreatLevel;
  confidenceScore: number;
  evidence: string[];

  category: string;
  tactics: string[];
  redFlags: string[];

  linkSafety?: LinkSafety;
};

const STORAGE_KEY = "threatlens_reports_v1";

function safeParse(json: string | null): unknown {
  try {
    return json ? JSON.parse(json) : null;
  } catch {
    return null;
  }
}

function toArray(value: unknown): ReportEntry[] {
  return Array.isArray(value) ? (value as ReportEntry[]) : [];
}

function uuid(): string {
  // modern browsers
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  // fallback
  return `r_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function getReports(): ReportEntry[] {
  const raw = safeParse(localStorage.getItem(STORAGE_KEY));
  const arr = toArray(raw);

  // basic sanitation + sort newest first
  return arr
    .filter((x) => x && typeof x === "object" && typeof (x as any).id === "string")
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function addReport(
  entry: Omit<ReportEntry, "id" | "createdAt" | "messagePreview">
): ReportEntry {
  const fullMessage = entry.fullMessage ?? "";
  const report: ReportEntry = {
    ...entry,
    id: uuid(),
    createdAt: Date.now(),
    messagePreview: fullMessage.length > 60 ? fullMessage.slice(0, 60) + "…" : fullMessage,
  };

  const current = getReports();
  const updated = [report, ...current];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return report;
}

export function clearReports(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function removeReport(id: string): void {
  const current = getReports();
  const updated = current.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
