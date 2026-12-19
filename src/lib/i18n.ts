// English / Simplified Chinese switch. Pages are written and prerendered in English; when a visitor picks
// 中文, every text node and visible attribute is swapped for its translation from zh-dict.ts, and kept in
// step as React updates the page. The choice is remembered (localStorage) and can be set by link (?lang=zh).
// Text inside [data-i18n-skip] (the language switch itself) is never touched.
import { useSyncExternalStore } from "react";
import { ZH, ZH_PHRASES } from "./zh-dict";

export type Lang = "en" | "zh";
const KEY = "wb-lang";
const EVENT = "wb-lang-change";
const ATTRS = ["alt", "aria-label", "placeholder", "title"];
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "SVG:STYLE"]);

let lang: Lang = "en";
let observer: MutationObserver | null = null;

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const phrase = (s: string) => ZH_PHRASES[s] ?? ZH[s] ?? ZH[s.charAt(0).toUpperCase() + s.slice(1)];

/** Generated strings that are not stored whole in the dictionary. */
const PATTERNS: [RegExp, (m: RegExpMatchArray) => string | undefined][] = [
  [/^Request a quote for (.+)$/, (m) => { const p = phrase(m[1]!); return p ? `索取${p}报价` : undefined; }],
  [/^Remove (.+)$/, (m) => { const p = phrase(m[1]!) ?? phrase(m[1]!.toLowerCase()); return p ? `移除${p}` : undefined; }],
  [/^Ask about (.+)$/, (m) => { const p = phrase(m[1]!); return p ? `咨询${p}` : undefined; }],
  [/^(\d+) photos?$/, (m) => `${m[1]} 张照片`],
  [/^View project: (.+)$/, (m) => { const p = ZH[m[1]!]; return p ? `查看项目：${p}` : undefined; }],
];

/** Translate one string; undefined when there is no translation (it then stays in English). */
export function zh(text: string): string | undefined {
  const k = norm(text);
  if (!k) return undefined;
  const hit = ZH[k];
  let out = hit;
  if (out === undefined) {
    for (const [re, fn] of PATTERNS) {
      const m = k.match(re);
      if (m) { out = fn(m); if (out) break; }
    }
  }
  if (out === undefined) return undefined;
  const lead = /^\s*/.exec(text)?.[0] ?? "";
  const trail = /\s*$/.exec(text)?.[0] ?? "";
  return lead + out + trail;
}

/** WhatsApp opening lines, rebuilt in Chinese from the same parts as the English. */
const MSG = "报价需要提供哪些资料？";
export function zhMessage(en: string): string | undefined {
  const bg = en.match(/^(.*) As background, I saw your (.+?)\. (What details.*)$/);
  if (bg) { const base = zhMessage(`${bg[1]} ${bg[3]}`); const p = phrase(bg[2]!); return base && p ? base.replace(MSG, `作为参考，我看过贵公司${p}。${MSG}`) : undefined; }
  if (/^Hi Wong Brothers Refrigeration, I'd like to ask about a project\. What details do you need for a quote\?$/.test(en)) return `您好 Wong Brothers Refrigeration，我想咨询一个项目。${MSG}`;
  let m = en.match(/^Hi Wong Brothers, I'm asking about (.+)\. What details do you need for a quote\?$/);
  if (m) { const p = phrase(m[1]!); return p ? `您好 Wong Brothers，我想咨询${p}。${MSG}` : undefined; }
  m = en.match(/^Hi Wong Brothers, I'm planning something similar to your (.+)\. What details do you need for a quote\?$/);
  if (m) { const p = phrase(m[1]!); return p ? `您好 Wong Brothers，我正在规划一个与贵公司${p}类似的项目。${MSG}` : undefined; }
  m = en.match(/^Hi Wong Brothers, I'm planning (.+)\. What details do you need for a quote\?$/);
  if (m) { const p = phrase(m[1]!); return p ? `您好 Wong Brothers，我正在规划${p}。${MSG}` : undefined; }
  m = en.match(/^Hi Wong Brothers, could you quote for (.+)\? What details do you need\?$/);
  if (m) { const p = phrase(m[1]!); return p ? `您好 Wong Brothers，可以为${p}报价吗？需要提供哪些资料？` : undefined; }
  return undefined;
}

// What we changed, so switching back restores the English exactly.
const textDone = new WeakMap<Node, { en: string; zh: string }>();
const attrDone = new WeakMap<Element, Record<string, { en: string; zh: string }>>();

function skipped(el: Element | null): boolean {
  for (let e = el; e; e = e.parentElement) {
    if (SKIP_TAGS.has(e.tagName.toUpperCase()) || e.hasAttribute("data-i18n-skip")) return true;
  }
  return false;
}

function setAttr(el: Element, name: string, value: string | undefined) {
  const cur = el.getAttribute(name);
  if (cur === null || value === undefined) return;
  const rec = attrDone.get(el) ?? {};
  if (rec[name]?.zh === cur) return;
  rec[name] = { en: cur, zh: value };
  attrDone.set(el, rec);
  if (value !== cur) el.setAttribute(name, value);
}

function translateAttrs(el: Element) {
  for (const a of ATTRS) { const v = el.getAttribute(a); if (v) setAttr(el, a, zh(v)); }
  if (el.tagName === "META" && el.getAttribute("name") === "description") { const v = el.getAttribute("content"); if (v) setAttr(el, "content", zh(v)); }
  if (el.tagName === "A") {
    const href = el.getAttribute("href") ?? "";
    const i = href.indexOf("text=");
    if (href.includes("wa.me") && i > 0) {
      try {
        const msg = zhMessage(decodeURIComponent(href.slice(i + 5)));
        if (msg) setAttr(el, "href", href.slice(0, i + 5) + encodeURIComponent(msg));
      } catch { /* leave the link as it is */ }
    }
  }
}

function translateNode(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (skipped(node.parentElement)) return;
    const cur = node.nodeValue ?? "";
    if (textDone.get(node)?.zh === cur) return;
    const t = zh(cur);
    if (t !== undefined && t !== cur) { textDone.set(node, { en: cur, zh: t }); node.nodeValue = t; }
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const el = node as Element;
  if (skipped(el)) return;
  translateAttrs(el);
  for (const c of Array.from(el.childNodes)) translateNode(c);
}

function restoreNode(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const rec = textDone.get(node);
    if (rec && node.nodeValue === rec.zh) node.nodeValue = rec.en;
    textDone.delete(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const el = node as Element;
  const rec = attrDone.get(el);
  if (rec) { for (const [a, v] of Object.entries(rec)) if (el.getAttribute(a) === v.zh) el.setAttribute(a, v.en); attrDone.delete(el); }
  for (const c of Array.from(el.childNodes)) restoreNode(c);
}

function apply(next: Lang) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = next === "zh" ? "zh-Hans" : "en";
  if (next === "zh") {
    translateNode(root);
    if (!observer) {
      observer = new MutationObserver((ms) => {
        for (const m of ms) {
          if (m.type === "characterData") translateNode(m.target);
          else if (m.type === "attributes") { if (!skipped(m.target as Element)) translateAttrs(m.target as Element); }
          else m.addedNodes.forEach(translateNode);
        }
      });
      observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS, "href", "content"] });
    }
  } else {
    observer?.disconnect();
    observer = null;
    restoreNode(root);
  }
  root.classList.remove("i18n-pending");
}

function stored(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "zh" || q === "en") { localStorage.setItem(KEY, q); return q; }
    return localStorage.getItem(KEY) === "zh" ? "zh" : "en";
  } catch { return "en"; }
}

/** Called once after the app has hydrated. */
export function startI18n() {
  lang = stored();
  // Let React finish hydrating every part of the page first: changing server-rendered text earlier is a hydration mismatch.
  const run = () => { apply(lang); window.dispatchEvent(new Event(EVENT)); };
  // (If a slow connection is still loading after 0.6 s, translate anyway: React re-renders any part it had not
  // hydrated yet, and the observer translates that again.)
  let done = false;
  const later = () => { if (!done) { done = true; requestAnimationFrame(() => setTimeout(run, 30)); } };
  if (lang !== "zh") run();
  else if (document.readyState === "complete") later();
  else { window.addEventListener("load", later, { once: true }); setTimeout(later, 600); }
}

export function setLang(next: Lang) {
  lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* private mode: still switch for this visit */ }
  apply(next);
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (cb: () => void) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); };
export const useLang = () => useSyncExternalStore(subscribe, () => lang, () => "en" as Lang);

/** Runs before first paint: hides the page until the Chinese is in place (at most 2.5 s). */
export const PRE_PAINT_SCRIPT = `try{var q=new URLSearchParams(location.search).get("lang");var l=q||localStorage.getItem("${KEY}");if(l==="zh"){var r=document.documentElement;r.lang="zh-Hans";r.classList.add("i18n-pending");setTimeout(function(){r.classList.remove("i18n-pending")},2500)}}catch(e){}`;
