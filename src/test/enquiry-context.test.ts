import { describe, expect, it } from "vitest";
import { contactSearch, openingLine } from "@/components/site/enquiry-context";
import { PROJECTS } from "@/components/site/content";

describe("Enquiry context", () => {
  it("reads naturally for every case, including the Maldives", () => {
    expect(openingLine({ project: "maldives-food-processing" })).toBe("Hi Wong Brothers, I'm planning something similar to your blast freezers and cold store in the Maldives. What details do you need for a quote?");
    for (const p of PROJECTS) expect(openingLine({ project: p.id })).not.toMatch(/for Food processing plant|undefined/);
  });
  it("prefers case, then technical item, then application, then service", () => {
    expect(openingLine({ service: "technical", item: "manual-sliding-door" })).toContain("manual sliding door");
    expect(openingLine({ service: "cold-room", application: "restaurant" })).toContain("a cold room for a restaurant kitchen");
    expect(openingLine({ service: "warehouse" })).toContain("a refrigerated warehouse or cold store");
    expect(openingLine({})).toContain("I'd like to ask about a project");
  });
  it("puts only the public choices in a contact link", () => {
    expect(contactSearch({ service: "process", application: undefined, project: "", item: undefined })).toEqual({ service: "process" });
  });
});
