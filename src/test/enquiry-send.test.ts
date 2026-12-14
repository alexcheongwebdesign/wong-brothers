import { describe, expect, it } from "vitest";
import { enquiryText, mailtoEnquiryHref, whatsappEnquiryHref } from "@/components/home/enquiry";

const f = { service: "", project: "", application: "", item: "", name: "Lee", company: "", phone: "+60 12-345 6789", email: "", message: "Enquiry: Blast freezers", size: "6 × 4 × 3", temp: "", location: "Shah Alam" };

describe("Enquiry hand-off", () => {
  it("lists only the fields the visitor filled, then the message", () => {
    expect(enquiryText(f)).toBe("Quote request from the website\nName: Lee\nPhone: +60 12-345 6789\nRoom dimensions (m): 6 × 4 × 3\nProject location: Shah Alam\n\nEnquiry: Blast freezers");
  });
  it("builds WhatsApp and email links with the enquiry encoded", () => {
    expect(whatsappEnquiryHref("https://wa.me/601118840825", "a b")).toBe("https://wa.me/601118840825?text=a%20b");
    const m = mailtoEnquiryHref("info@wongbros.com", f);
    expect(m.startsWith("mailto:info@wongbros.com?subject=Quote%20request%3A%20Lee&body=")).toBe(true);
    expect(decodeURIComponent(m.split("body=")[1] ?? "")).toBe(enquiryText(f));
  });
});
