import { describe, expect, it } from "vitest";
import { mergePrefill, validateEnquiry } from "@/components/home/enquiry";

describe("Enquiry form", () => {
  it("requires a name", () => {
    expect(validateEnquiry({ name: " ", phone: "0123456789", email: "" }).name).toBeDefined();
  });
  it("accepts a phone number or an email address", () => {
    expect(validateEnquiry({ name: "Lee", phone: "+60 12-345 6789", email: "" })).toEqual({});
    expect(validateEnquiry({ name: "Lee", phone: "", email: "lee@example.com" })).toEqual({});
  });
  it("rejects when neither phone nor email is given", () => {
    expect(validateEnquiry({ name: "Lee", phone: "", email: "" }).contact).toBeDefined();
  });
  it("rejects an invalid phone or email", () => {
    expect(validateEnquiry({ name: "Lee", phone: "abc", email: "" }).phone).toBeDefined();
    expect(validateEnquiry({ name: "Lee", phone: "", email: "lee@" }).email).toBeDefined();
  });
});

describe("Enquiry prefill", () => {
  it("fills an empty message", () => {
    expect(mergePrefill("", undefined, "Enquiry: Blast freezers")).toBe("Enquiry: Blast freezers");
  });
  it("replaces only the generated line and keeps typed notes", () => {
    const typed = "Enquiry: Blast freezers\nAbout 6 x 4 m";
    expect(mergePrefill(typed, "Enquiry: Blast freezers", "Enquiry: WB PU panel, 150 mm")).toBe("Enquiry: WB PU panel, 150 mm\nAbout 6 x 4 m");
  });
  it("puts the generated line above notes typed before any selection", () => {
    expect(mergePrefill("Need a quote soon", undefined, "Enquiry: Clean rooms")).toBe("Enquiry: Clean rooms\nNeed a quote soon");
  });
});
