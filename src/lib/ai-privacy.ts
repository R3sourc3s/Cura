/**
 * Keeps people's names out of prompts sent to the AI provider.
 *
 * Cura's AI features run on OpenAI in the US. Prompts are built from care
 * records, and the free text in those records (care notes, incidents, care
 * plans, chat messages) mentions residents, relatives, GPs and staff by
 * name. `Redactor` swaps every name Cura knows for a label before the text
 * leaves, and can swap the labels back in the reply when staff need to see
 * real names (the chat).
 *
 * It only knows names that are recorded in Cura. A name typed into a note
 * that isn't on any record (a visitor, say) is not caught.
 */

export type PersonKind = "resident" | "staff" | "relative" | "gp";

type Entry = { pattern: RegExp; label: string; name: string };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Single name parts shorter than this, or that are ordinary words, are left
// alone so "Mr", "Dr" or a resident called "Will" or "May" don't mangle text.
const MIN_PART = 3;
const COMMON_WORDS = new Set([
  "will", "may", "june", "april", "august", "grace", "faith", "hope", "joy", "rose", "summer",
  "mark", "bill", "art", "sky", "dawn", "ivy", "lily", "daisy", "hazel", "holly", "robin",
  "frank", "earl", "king", "page", "hall", "wood", "green", "brown", "white", "black", "young",
  "long", "short", "hill", "bell", "cook", "baker", "carer", "nurse", "staff", "mrs", "miss",
]);

function words(name: string): string[] {
  return name.split(/[\s-]+/).map((w) => w.replace(/[^\p{L}'’]/gu, "")).filter(Boolean);
}

export class Redactor {
  private full = new Map<string, { label: string; name: string }>();
  private parts = new Map<string, Set<string>>(); // lower-cased part -> labels
  private partName = new Map<string, string>();
  private counters: Record<PersonKind, number> = { resident: 0, staff: 0, relative: 0, gp: 0 };
  private entries: Entry[] | null = null;

  /**
   * @param ambiguousLabel used when a single first or last name belongs to more than one person
   */
  constructor(private ambiguousLabel = "[name]") {}

  /** Register a person. Returns the label that stands in for them. */
  add(name: string | null | undefined, kind: PersonKind, label?: string): string | undefined {
    const clean = (name ?? "").trim().replace(/\s+/g, " ");
    if (words(clean).length === 0) return undefined;
    const key = clean.toLowerCase();
    const existing = this.full.get(key);
    if (existing) return existing.label;

    const assigned = label ?? Redactor.defaultLabel(kind, this.counters[kind]++);
    this.full.set(key, { label: assigned, name: clean });
    for (const w of words(clean)) {
      const lw = w.toLowerCase();
      if (lw.length < MIN_PART || COMMON_WORDS.has(lw)) continue;
      const set = this.parts.get(lw) ?? new Set<string>();
      set.add(assigned);
      this.parts.set(lw, set);
      this.partName.set(`${assigned}|${lw}`, w);
    }
    this.entries = null;
    return assigned;
  }

  private static defaultLabel(kind: PersonKind, n: number): string {
    const letter = n < 26 ? String.fromCharCode(65 + n) : String(n + 1);
    return { resident: "Resident", staff: "Staff member", relative: "Relative", gp: "GP" }[kind] + " " + letter;
  }

  private compile(): Entry[] {
    if (this.entries) return this.entries;
    const list: Entry[] = [];
    // Full names first, longest first, so "Mabel Foster" wins over "Mabel".
    for (const [key, { label, name }] of [...this.full].sort((a, b) => b[0].length - a[0].length)) {
      const body = words(key).map(escape).join("[\\s-]+");
      list.push({ pattern: new RegExp(`(?<![\\p{L}])${body}(?![\\p{L}])`, "giu"), label, name });
    }
    for (const [part, labels] of [...this.parts].sort((a, b) => b[0].length - a[0].length)) {
      const label = labels.size === 1 ? [...labels][0] : this.ambiguousLabel;
      const name = labels.size === 1 ? this.partName.get(`${label}|${part}`) ?? part : part;
      list.push({ pattern: new RegExp(`(?<![\\p{L}])${escape(part)}(?![\\p{L}])`, "giu"), label, name });
    }
    this.entries = list;
    return list;
  }

  /** Replace every known name in `text` with its label. */
  redact(text: string | null | undefined): string {
    let out = text ?? "";
    for (const e of this.compile()) out = out.replace(e.pattern, e.label);
    return out;
  }

  /** Put real names back in place of labels (for replies shown to staff). */
  restore(text: string): string {
    let out = text;
    const seen = new Set<string>();
    // Longest labels first so "Resident AB" isn't hit by "Resident A".
    for (const { label, name } of [...this.full.values()].sort((a, b) => b.label.length - a.label.length)) {
      if (seen.has(label)) continue;
      seen.add(label);
      out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escape(label)}(?![\\p{L}\\p{N}])`, "gu"), name);
    }
    return out;
  }
}

type Json = Record<string, unknown>;
type Getter = (path: string) => Promise<Json>;

const results = (j: Json | undefined): Json[] => (Array.isArray(j?.results) ? (j.results as Json[]) : Array.isArray(j) ? (j as unknown as Json[]) : []);

/**
 * Load every name Cura holds for this care home into `redactor`: residents
 * (current and former), their next of kin and GPs, and staff. A list the
 * signed-in user can't read is skipped; the others still apply.
 */
export async function loadKnownNames(redactor: Redactor, get: Getter): Promise<void> {
  const [residents, users] = await Promise.allSettled([
    get("residents/?page_size=1000"),
    get("auth/users/?page_size=1000"),
  ]);
  if (residents.status === "fulfilled") {
    for (const r of results(residents.value)) {
      redactor.add(fullName(r), "resident");
      redactor.add(r.next_of_kin_name as string, "relative");
      redactor.add(r.gp_name as string, "gp");
    }
  }
  if (users.status === "fulfilled") {
    for (const u of results(users.value)) redactor.add(fullName(u), "staff");
  }
}

export function fullName(p: Json): string {
  return ((p.full_name as string) || `${p.first_name ?? ""} ${p.last_name ?? ""}`).trim();
}

/** Ages over 90 are rare enough to help identify someone, so they're grouped. */
export function ageBand(age: unknown): string {
  const n = Number(age);
  if (!Number.isFinite(n) || n <= 0) return "unknown";
  return n >= 90 ? "90 or over" : String(Math.floor(n));
}

/** "admitted 41 days ago" instead of an exact admission date. */
export function daysSince(date: unknown): string {
  const t = new Date(String(date)).getTime();
  if (!Number.isFinite(t)) return "unknown";
  return String(Math.max(0, Math.floor((Date.now() - t) / 86400000)));
}
