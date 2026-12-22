// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

// Everything sent to "OpenAI" is captured here; nothing leaves the machine.
const sent: string[] = [];
let reply = "";
vi.mock("openai", () => ({
  default: class {
    chat = {
      completions: {
        create: async (args: { messages: { content: unknown }[] }) => {
          sent.push(JSON.stringify(args.messages));
          return { choices: [{ message: { content: reply, refusal: null } }] };
        },
      },
    };
  },
}));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => ({ value: "token" }) }) }));

// A care home whose records name people everywhere.
const resident = {
  id: 7, first_name: "Mabel", last_name: "Foster", full_name: "Mabel Foster", age: 93, room_number: "4A",
  admission_date: "2026-11-11", next_of_kin_name: "Peter Foster", gp_name: "Dr Anika Rao",
  fall_risk: "critical", pressure_ulcer_risk: "medium", conditions: [{ name: "Dementia" }],
  allergies: [{ allergen: "Penicillin", severity: "severe", reaction: "Mabel came out in a rash" }],
};
const saved: string[] = [];
const api: Record<string, unknown> = {
  "residents/7/": resident,
  "residents/?page_size=1000": { results: [resident] },
  "residents/?is_active=true": { results: [resident] },
  "auth/users/?page_size=1000": { results: [{ first_name: "Sarah", last_name: "Mitchell" }] },
  "care-notes/": { results: [{ recorded_at: "2026-12-20", category: "general", content: "Sarah Mitchell helped Mabel to the lounge; Peter Foster visited." }] },
  "incidents/": { results: [{ incident_date: "2026-12-19", incident_type: "fall", severity: "low", description: "Mabel Foster found on floor by Sarah." }] },
};
const IDENTIFIERS = /Mabel|Foster|Sarah|Mitchell|Peter|Anika|Rao|4A|2026-11-11|\b93\b/;

beforeEach(() => {
  sent.length = 0;
  saved.length = 0;
  process.env.OPENAI_API_KEY = "test";
  vi.stubGlobal("fetch", async (url: string, init?: { method?: string; body?: string }) => {
    const path = String(url).split("/api/v1/")[1] ?? "";
    if (init?.method && init.method !== "GET") {
      saved.push(init.body ?? "");
      return new Response(JSON.stringify({ id: 99, version: 1 }), { status: 201 });
    }
    const key = Object.keys(api).find((k) => path === k || (k.endsWith("/") && path.startsWith(k.split("?")[0]) && !k.includes("?") && path.startsWith(k)));
    return new Response(JSON.stringify(key ? api[key] : { results: [] }), { status: 200 });
  });
});

describe("AI routes keep names out of prompts", () => {
  it("draft care plan: no names, room, admission date or exact age sent; names restored in the saved plan", async () => {
    reply = JSON.stringify({
      summary: "[RESIDENT] is at high risk of falls. Staff member A supports transfers.",
      review_in_days: 14,
      sections: [{ title: "Mobility & falls", content: "Support [RESIDENT] to walk with Staff member A.", risk_level: "high" }],
    });
    const { POST } = await import("./residents/[id]/draft-care-plan/route");
    const res = await POST(new NextRequest("http://localhost/api/ai/residents/7/draft-care-plan", { method: "POST" }), { params: Promise.resolve({ id: "7" }) });

    expect(res.status).toBe(201);
    expect(sent).toHaveLength(1);
    expect(sent[0]).not.toMatch(IDENTIFIERS);
    expect(sent[0]).toContain("[RESIDENT]");
    expect(sent[0]).toContain("90 or over");
    const plan = saved.join("\n");
    expect(plan).toContain("Support Mabel to walk with Sarah Mitchell.");
    expect(plan).not.toContain("[RESIDENT]");
  });

  it("chat: labels go out, real names come back", async () => {
    reply = "Resident A slept well; Staff member A checked at 2am.";
    const { POST } = await import("./chat/route");
    const res = await POST(new NextRequest("http://localhost/api/ai/chat", {
      method: "POST",
      body: JSON.stringify({ message: "How did Mabel Foster sleep? Ask Sarah.", history: [{ role: "assistant", content: "Peter Foster called earlier." }] }),
    }));

    expect(sent).toHaveLength(1);
    expect(sent[0]).not.toMatch(IDENTIFIERS);
    expect(sent[0]).toContain("Resident A");
    expect((await res.json()).response).toBe("Mabel Foster slept well; Sarah Mitchell checked at 2am.");
  });
});
