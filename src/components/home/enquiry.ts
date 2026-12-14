export type EnquiryErrors = Partial<Record<"name" | "contact" | "phone" | "email", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validPhone(v: string) {
  return /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 7;
}
export function validEmail(v: string) {
  return EMAIL_RE.test(v);
}

/** Name is required, plus at least one valid way to reply: phone or email. */
export function validateEnquiry({ name, phone, email }: { name: string; phone: string; email: string }): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const p = phone.trim();
  const e = email.trim();
  if (!name.trim()) errors.name = "Please enter your name.";
  if (p && !validPhone(p)) errors.phone = "Please enter a valid phone number.";
  if (e && !validEmail(e)) errors.email = "Please enter a valid email address.";
  if (!p && !e) errors.contact = "Please give a phone number or an email address.";
  return errors;
}

/** Replace only the previously generated enquiry line, keeping whatever the visitor typed. */
export function mergePrefill(current: string, previousGenerated: string | undefined, next: string) {
  if (previousGenerated && current.startsWith(previousGenerated)) {
    return next + current.slice(previousGenerated.length);
  }
  const notes = current.trim();
  return notes ? `${next}\n${current}` : next;
}

export type EnquiryFields = {
  service: string; project: string; application: string; item: string;
  name: string; company: string; phone: string; email: string; message: string;
  size: string; temp: string; location: string;
};

/** Plain-text enquiry, used for WhatsApp, email and the Web3Forms message body. */
export function enquiryText(f: EnquiryFields) {
  const rows: [string, string][] = [
    ["Service", f.service], ["Application", f.application], ["Asking about", f.item], ["Similar project", f.project],
    ["Name", f.name], ["Company", f.company], ["Phone", f.phone], ["Email", f.email],
    ["Room dimensions (m)", f.size], ["Target temperature (°C)", f.temp], ["Project location", f.location],
  ];
  const lines = rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  const msg = f.message.trim();
  return ["Quote request from the website", ...lines, ...(msg ? ["", msg] : [])].join("\n");
}

/** wa.me link with the enquiry typed in; the visitor still presses Send. */
export function whatsappEnquiryHref(waBase: string, text: string) {
  return `${waBase}?text=${encodeURIComponent(text)}`;
}

export function mailtoEnquiryHref(to: string, f: EnquiryFields) {
  const subject = `Quote request: ${f.name.trim()}${f.company.trim() ? ` (${f.company.trim()})` : ""}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText(f))}`;
}

/** POST to Web3Forms. Resolves true only on an HTTP success with success === true. */
export async function sendViaWeb3Forms(key: string, f: EnquiryFields, timeoutMs = 12000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject: `Website quote request: ${f.name.trim()}`,
        from_name: "Wong Brothers Refrigeration website",
        ...(f.email.trim() ? { replyto: f.email.trim() } : {}),
        service: f.service, application: f.application, item: f.item, similar_project: f.project,
        name: f.name, company: f.company, phone: f.phone, email: f.email,
        room_dimensions_m: f.size, target_temperature_c: f.temp, project_location: f.location,
        message: f.message,
        botcheck: "",
      }),
      signal: ctrl.signal,
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean };
    return res.ok && data.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
