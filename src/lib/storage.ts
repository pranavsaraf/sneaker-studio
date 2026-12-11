import type { Design } from "./design";

export interface SavedDesign {
  id: string;
  name: string;
  design: Design;
  updatedAt: number;
}

const KEY = "ss_designs_v1";
const SUB_KEY = "ss_submissions_v1";

export function newId(prefix = "D"): string {
  const s = Math.random().toString(36).slice(2, 7).toUpperCase();
  const t = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${t}${s}`;
}

function read<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, v: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage unavailable (private mode) */
  }
}

export function listDesigns(): SavedDesign[] {
  return read<SavedDesign>(KEY).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function saveDesign(design: Design, name: string, id?: string): SavedDesign {
  const all = read<SavedDesign>(KEY);
  const item: SavedDesign = { id: id || newId("D"), name: name || "Untitled pair", design, updatedAt: Date.now() };
  const i = all.findIndex((x) => x.id === item.id);
  if (i >= 0) all[i] = item;
  else all.push(item);
  write(KEY, all.slice(-50));
  return item;
}

export function deleteDesign(id: string) {
  write(
    KEY,
    read<SavedDesign>(KEY).filter((x) => x.id !== id),
  );
}

export interface Submission {
  id: string;
  createdAt: number;
  summary: string;
  link: string;
}

export function addSubmission(s: Submission) {
  write(SUB_KEY, [...read<Submission>(SUB_KEY), s].slice(-30));
}

export function listSubmissions(): Submission[] {
  return read<Submission>(SUB_KEY).sort((a, b) => b.createdAt - a.createdAt);
}
