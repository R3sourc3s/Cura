import { describe, expect, it } from "vitest";
import { Redactor, ageBand, loadKnownNames } from "./ai-privacy";

describe("Redactor", () => {
  it("replaces full names, single name parts and possessives", () => {
    const r = new Redactor();
    r.add("Mabel Foster", "resident", "the resident");
    r.add("Sarah Mitchell", "staff");
    const out = r.redact("Mabel Foster fell. Sarah Mitchell helped Mabel up; Foster's hip hurts. MABEL refused tea.");
    expect(out).toBe("the resident fell. Staff member A helped the resident up; the resident's hip hurts. the resident refused tea.");
    expect(out).not.toMatch(/mabel|foster|sarah|mitchell/i);
  });

  it("does not touch parts of other words or common words", () => {
    const r = new Redactor();
    r.add("Ann Will", "resident");
    expect(r.redact("Annual review: she will eat if Ann is helped.")).toBe("Annual review: she will eat if Resident A is helped.");
  });

  it("uses a neutral label when a first name is shared", () => {
    const r = new Redactor();
    r.add("Mary Jones", "resident");
    r.add("Mary Collins", "staff");
    expect(r.redact("Mary gave Mary Jones her tablets")).toBe("[name] gave Resident A her tablets");
  });

  it("handles hyphenated and accented names", () => {
    const r = new Redactor();
    r.add("Zoë Smith-Owen", "resident");
    expect(r.redact("Zoë Smith-Owen and Zoë")).toBe("Resident A and Resident A");
  });

  it("restores labels to real names, longest label first", () => {
    const r = new Redactor();
    const names = Array.from({ length: 28 }, (_, i) => `Person${String.fromCharCode(97 + (i % 26))} Surname${i}`);
    names.forEach((n) => r.add(n, "resident"));
    expect(r.restore("Resident A and Resident 28")).toBe(`${names[0]} and ${names[27]}`);
  });

  it("round-trips a chat message", () => {
    const r = new Redactor();
    r.add("Mabel Foster", "resident");
    const sent = r.redact("How is Mabel Foster today?");
    expect(sent).toBe("How is Resident A today?");
    expect(r.restore("Resident A had a settled night.")).toBe("Mabel Foster had a settled night.");
  });
});

describe("loadKnownNames", () => {
  it("collects residents, relatives, GPs and staff, and survives a forbidden list", async () => {
    const r = new Redactor();
    await loadKnownNames(r, async (path) => {
      if (path.startsWith("residents/")) return { results: [{ full_name: "Mabel Foster", next_of_kin_name: "Peter Foster", gp_name: "Dr Anika Rao" }] };
      throw new Error("403");
    });
    expect(r.redact("Peter Foster rang Dr Anika Rao about Mabel")).toBe("Relative A rang GP A about Resident A");
  });
});

describe("ageBand", () => {
  it("groups ages of 90 and over", () => {
    expect(ageBand(87)).toBe("87");
    expect(ageBand(93)).toBe("90 or over");
    expect(ageBand(undefined)).toBe("unknown");
  });
});
