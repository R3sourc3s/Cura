import { describe, expect, it } from "vitest";
import { sentryDataCollection } from "./sentry-data-collection";

// Anything left on would send resident or staff data to Sentry.
function collected(value: unknown, path: string): string[] {
  if (value === true) return [path];
  if (Array.isArray(value)) return value.length ? [path] : [];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => collected(v, `${path}.${k}`));
  }
  return [];
}

describe("sentryDataCollection", () => {
  it("collects no request, user, AI, database or variable data", () => {
    const { frameContextLines, ...rest } = sentryDataCollection;
    expect(collected(rest, "dataCollection")).toEqual([]);
    expect(frameContextLines).toBeLessThanOrEqual(5);
  });
});
