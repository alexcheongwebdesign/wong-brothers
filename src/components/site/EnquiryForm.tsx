import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Info, Mail, MessageCircle, X } from "lucide-react";
import { enquiryText, mailtoEnquiryHref, sendViaWeb3Forms, validateEnquiry, whatsappEnquiryHref, type EnquiryErrors, type EnquiryFields } from "../home/enquiry";
import { EMAIL, PHONE_HREF, PHONE_LABEL, PREVIEW, WEB3FORMS_KEY, WHATSAPP_HREF } from "../home/site";
import { APPLICATIONS, projectById, SERVICES, techItem, type AppKey, type ServiceKey } from "./content";
import { askFor, clearDraft, DRAFT, serviceSummary } from "./enquiry-context";

const inputCls =
  "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base text-foreground outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ice-soft aria-[invalid=true]:border-destructive";

function Field({ id, label, type = "text", auto, hint, error, required = false }: {
  id: string; label: string; type?: string; auto: string; hint?: string; error?: string | undefined; required?: boolean;
}) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <div className="text-sm font-medium">
      <label htmlFor={id}>{label}{required && <span className="text-primary"> *</span>}</label>
      <input id={id} name={id} type={type} autoComplete={auto} defaultValue={DRAFT[id] ?? ""} aria-invalid={error ? true : undefined} aria-describedby={describedBy || undefined} className={inputCls} />
      {hint && <p id={`${id}-hint`} className="mt-1 text-xs font-normal text-muted-foreground">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1 text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}

type Status = "idle" | "preview" | "sending" | "sent" | "handoff" | "failed";

type Selection = { service?: ServiceKey | undefined; project?: string | undefined; application?: AppKey | undefined; item?: string | undefined; ref?: "kept" | undefined };

export function EnquiryForm({ service: initialService, project: initialProject, application: initialApp, item: initialItem, keptRef: initialRef, onSelection }: Omit<Selection, "ref"> & { keptRef?: "kept" | undefined;  onSelection?: (s: Selection) => void }) {
  const [service, setService] = useState<ServiceKey | "">(initialService ?? "");
  const [project, setProject] = useState(projectById(initialProject));
  const [application, setApplication] = useState(APPLICATIONS.find((a) => a.key === initialApp));
  const [item, setItem] = useState(techItem(initialItem));
  // A new query (e.g. a project link followed while on Contact) updates the selection in place;
  // typed fields are uncontrolled and the form is never remounted, so nothing typed is lost.
  useEffect(() => { if (initialService) setService(initialService); }, [initialService]);
  useEffect(() => { if (initialProject) setProject(projectById(initialProject)); }, [initialProject]);
  useEffect(() => { if (initialApp) setApplication(APPLICATIONS.find((a) => a.key === initialApp)); }, [initialApp]);
  useEffect(() => { if (initialItem) setItem(techItem(initialItem)); }, [initialItem]);
  const current = (over: Partial<Selection>): Selection => ({ service: service || undefined, project: project?.id, application: application?.key, item: item?.id, ref: keepRef ? "kept" : undefined, ...over });
  // A new service replaces choices that belong to a different request: an industry for another service, a
  // product for anything but panels and doors, a specialist subject for anything but specialist work. Typed
  // fields are untouched. A project is kept only as a reference the visitor can keep or remove.
  const chooseService = (key: ServiceKey) => {
    const keepApp = application && application.service === key ? application : undefined;
    const keepItem = item && item.service === key ? item : undefined;
    setService(key);
    setApplication(keepApp);
    setItem(keepItem);
    setKeepRef(false);
    onSelection?.(current({ service: key, application: keepApp?.key, item: keepItem?.id, ref: undefined }));
  };
  const [keepRef, setKeepRef] = useState(initialRef === "kept");
  const keepReference = () => { setKeepRef(true); onSelection?.(current({ ref: "kept" })); };
  // With a choice already made, show it as a summary and keep the eight options behind Change.
  const [changing, setChanging] = useState(false);
  const preselected = !!(initialService || initialProject || initialApp || initialItem);
  const showChoices = !preselected || changing || !service;
  const switched = !!(project && service && service !== project.type);
  const subject = project && !switched ? `${project.title}, ${project.client}` : item ? item.label : application ? application.formLabel : serviceSummary(service);
  const ask = askFor({ service: service || undefined, application: application?.key, item: item?.id });
  const removeProject = () => {
    setProject(undefined);
    setKeepRef(false);
    onSelection?.(current({ project: undefined, ref: undefined }));
  };
  const removeApplication = () => {
    setApplication(undefined);
    onSelection?.(current({ application: undefined }));
  };
  const removeItem = () => {
    setItem(undefined);
    onSelection?.(current({ item: undefined }));
  };
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [fields, setFields] = useState<EnquiryFields | null>(null);

  // Keep typed details in memory so leaving the page and coming Back restores them.
  function onDraftInput(e: FormEvent<HTMLFormElement>) {
    const t = e.target as HTMLInputElement | HTMLTextAreaElement;
    if (t.name && t.type !== "radio") DRAFT[t.name] = t.value;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const str = (k: string) => String(data.get(k) ?? "");
    const next = validateEnquiry({ name: str("name"), phone: str("phone"), email: str("email") });
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      const first = next.name ? "name" : next.phone || next.contact ? "phone" : "email";
      form.querySelector<HTMLInputElement>(`#${first}`)?.focus();
      return;
    }
    const f: EnquiryFields = {
      service: SERVICES.find((s) => s.key === service)?.label ?? "",
      project: project ? `${project.title}, ${project.client}` : "",
      application: application?.formLabel ?? "", item: item?.label ?? "",
      name: str("name"), company: str("company"), phone: str("phone"), email: str("email"),
      message: str("message"), size: str("size"), temp: str("temp"), location: str("location"),
    };
    setFields(f);
    if (PREVIEW) return setStatus("preview");
    if (!WEB3FORMS_KEY) return setStatus("handoff");
    setStatus("sending");
    if (await sendViaWeb3Forms(WEB3FORMS_KEY, f)) {
      form.reset();
      clearDraft();
      setStatus("sent");
    } else {
      setStatus("failed");
    }
  }

  return (
    <form id="enquiry" data-avoid-float onSubmit={onSubmit} onInput={onDraftInput} noValidate className="scroll-mt-24 grid gap-5 rounded-lg border border-border bg-background p-6 sm:grid-cols-2 sm:p-8">
      {!showChoices && (
        <div className="flex items-start justify-between gap-4 rounded-md border border-primary bg-ice-soft p-4 sm:col-span-2">
          <p className="text-sm"><span className="block text-xs font-semibold uppercase tracking-[0.12em] text-primary">You're asking about</span><strong className="mt-0.5 block text-base">{subject}</strong></p>
          <button type="button" onClick={() => setChanging(true)} aria-expanded={false} aria-controls="service-choices" className="min-h-11 shrink-0 rounded-md border border-border bg-background px-4 text-sm font-semibold hover:border-primary hover:text-primary">Change</button>
        </div>
      )}
      <fieldset id="service-choices" hidden={!showChoices} className="sm:col-span-2">
        <legend className="text-sm font-medium">What do you need?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <label key={s.key} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-md border px-3 text-sm font-medium transition ${service === s.key ? "border-primary bg-ice-soft" : "border-border hover:bg-surface"}`}>
              <input type="radio" name="service" value={s.key} checked={service === s.key} onChange={() => chooseService(s.key)} className="h-4 w-4 accent-[var(--primary)]" />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      {showChoices && (application || item) && (
        <ul className="flex flex-wrap gap-2 sm:col-span-2" aria-label="Your selection">
          {application && (
            <li className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-surface pl-3 text-sm">
              <span className="text-muted-foreground">For:</span> <strong className="font-semibold">{application.formLabel}</strong>
              <button type="button" onClick={removeApplication} aria-label={`Remove ${application.formLabel}`} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-background"><X className="h-4 w-4" aria-hidden /></button>
            </li>
          )}
          {item && (
            <li className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-surface pl-3 text-sm">
              <span className="text-muted-foreground">Asking about:</span> <strong className="font-semibold">{item.label}</strong>
              <button type="button" onClick={removeItem} aria-label={`Remove ${item.label}`} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-background"><X className="h-4 w-4" aria-hidden /></button>
            </li>
          )}
        </ul>
      )}

      {project && (showChoices || switched) && (
        <div className="rounded-md border border-border bg-surface p-3 text-sm sm:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <p><span className="text-muted-foreground">Similar to: </span><strong>{project.title}</strong>, {project.client}</p>
            <button type="button" onClick={removeProject} aria-label="Remove project reference" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md hover:bg-background">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          {switched && !keepRef && (
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-2" role="group" aria-label="Project reference">
              <span className="text-muted-foreground">You changed the service. Keep this project as a reference?</span>
              <button type="button" onClick={keepReference} className="min-h-9 font-semibold text-primary hover:underline">Keep it</button>
              <button type="button" onClick={removeProject} className="min-h-9 font-semibold text-primary hover:underline">Remove it</button>
            </div>
          )}
        </div>
      )}

      <p className="-mb-2 text-xs text-muted-foreground sm:col-span-2"><span className="text-primary">*</span> Required</p>
      <Field id="name" label="Name" auto="name" required error={errors.name} />
      <Field id="company" label="Company (optional)" auto="organization" />
      <fieldset className="grid gap-4 sm:col-span-2 sm:grid-cols-2" aria-describedby="contact-note">
        <legend id="contact-note" className="mb-1 text-sm text-muted-foreground sm:col-span-2">Phone or email: give at least one so we can reply.</legend>
        <Field id="phone" label="Phone" type="tel" auto="tel" error={errors.phone ?? errors.contact} />
        <Field id="email" label="Email" type="email" auto="email" error={errors.email} />
      </fieldset>
      <div className="text-sm font-medium sm:col-span-2">
        <label htmlFor="message">{ask.q}</label>
        <p id="message-hint" className="mt-1 text-xs font-normal text-muted-foreground" aria-live="polite">{ask.hint}</p>
        <textarea id="message" name="message" rows={5} defaultValue={DRAFT["message"] ?? ""} aria-describedby="message-hint" className={inputCls} />
      </div>
      <div className="sm:col-span-2"><Field id="location" label="Site location (optional)" auto="address-level2" hint="A town or area is enough." /></div>
      <details className="group rounded-md border border-border sm:col-span-2" open={!!(DRAFT["size"] || DRAFT["temp"]) || undefined}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold">
          Add details if you know them
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="grid gap-4 border-t border-border p-4 sm:grid-cols-2">
          <Field id="size" label="Approximate size" auto="off" hint={service === "technical" ? "Opening or panel size in mm, and how many" : "Room size in metres, floor area or pallet count"} />
          <Field id="temp" label="Target temperature (°C)" auto="off" />
        </div>
      </details>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:gap-5">
        <button type="submit" disabled={status === "sending"} aria-describedby={PREVIEW ? "preview-form-note" : undefined} className="motion-button min-h-11 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
          {status === "sending" ? "Sending…" : PREVIEW ? "Preview enquiry" : "Send enquiry"}
        </button>
        {PREVIEW && (
          <p id="preview-form-note" className="flex items-start gap-2 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            Preview: this form doesn't send anything yet.
          </p>
        )}
      </div>
      <div role="status" aria-live="polite" className="sm:col-span-2">
        {status === "preview" && (
          <p className="flex items-start gap-2 rounded-md border border-border bg-surface p-4 text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            <span><strong>Preview only. No enquiry was sent.</strong> Your details are still in the form.</span>
          </p>
        )}
        {status === "sent" && (
          <p className="flex items-start gap-2 rounded-md border border-border bg-surface p-4 text-sm">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            <span><strong>Thank you, your enquiry has been sent.</strong> We'll reply by phone or email.</span>
          </p>
        )}
        {(status === "handoff" || status === "failed") && fields && (
          <div className="rounded-md border border-border bg-surface p-4 text-sm">
            <p className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span>
                {status === "failed"
                  ? <><strong>Your enquiry couldn't be sent from the website.</strong> Your details are still in the form. Send it another way:</>
                  : <><strong>Your enquiry is ready.</strong> Choose how to send it, then press Send in the app that opens:</>}
              </span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={whatsappEnquiryHref(WHATSAPP_HREF, enquiryText(fields))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90">
                <MessageCircle className="h-4 w-4" aria-hidden />Send on WhatsApp
              </a>
              <a href={mailtoEnquiryHref(EMAIL, fields)} className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border bg-background px-4 font-semibold hover:bg-surface">
                <Mail className="h-4 w-4" aria-hidden />Send by email
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Or call <a href={PHONE_HREF} className="underline underline-offset-2">{PHONE_LABEL}</a>.</p>
          </div>
        )}
      </div>
    </form>
  );
}
