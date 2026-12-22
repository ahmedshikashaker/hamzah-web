{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Two views in one page: the landing page, and the contact page at #contact ---------- */
const views = $$("[data-view]"), title = document.title;
const route = (moved) => {
  const contact = location.hash === "#contact";
  views.forEach((v) => { v.hidden = (v.dataset.view === "contact") !== contact; });
  document.documentElement.classList.toggle("on-contact", contact);
  document.title = contact ? "Contact, " + title : title;
  const link = $('.top nav a[href="#contact"]');
  if (contact) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  if (contact) { scrollTo({ top: 0, behavior: "instant" }); link.parentElement.scrollLeft = link.offsetLeft; }
  else if (moved && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
};
addEventListener("hashchange", () => route(true));
route(false);

/* ---------- The three clocks ---------- */
const clocks = $$("[data-zone]").map((n) => [n, new Intl.DateTimeFormat("en-GB", { timeZone: n.dataset.zone, hour: "2-digit", minute: "2-digit", hour12: false })]);
const tick = () => clocks.forEach(([n, f]) => { n.textContent = f.format(new Date()); });
tick(); setInterval(tick, 4000);

/* ---------- Copy buttons ---------- */
const copies = (button, text, said) => {
  const label = button.textContent;
  let back = 0;
  button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(text()); button.textContent = said; } catch { button.textContent = "Select and copy the text"; }
    clearTimeout(back); back = setTimeout(() => { button.textContent = label; }, 1800);
  });
};
$$("[data-copy]").forEach((b) => copies(b, () => b.dataset.copy, "Copied"));

/* ---------- The brief: the same fields, checks and message as hamzahllc.com ---------- */
const PRODUCT = "Keycloak Audit Dashboard", TO = "info@hamzahllc.com";
// A site that can mail the brief itself names its handler: <html data-contact-api="/api/contact">.
// Without one, the visitor's own mail app sends it.
const api = document.documentElement.dataset.contactApi;
const form = $("#brief"), names = ["fullName", "email", "company", "serviceType", "message"];
const field = (n) => form.elements.namedItem(n), button = $("button[type=submit]", form), failed = $("#c-failed");

const mark = (n, text) => {
  const f = field(n), id = f.id + "-error";
  document.getElementById(id)?.remove();
  if (!text) { f.removeAttribute("aria-invalid"); f.removeAttribute("aria-describedby"); return; }
  const p = document.createElement("p"); p.id = id; p.className = "wrong"; p.textContent = text;
  f.after(p); f.setAttribute("aria-invalid", "true"); f.setAttribute("aria-describedby", id);
};
const check = () => {
  const bad = names.filter((n) => {
    const v = field(n).value.trim();
    const text = !v ? "Required" : n === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "That email does not look right" : "";
    mark(n, text); return text;
  });
  if (bad.length) field(bad[0]).focus();
  return !bad.length;
};
names.forEach((n) => field(n).addEventListener("input", () => { mark(n, ""); failed.hidden = true; }));

const show = (id) => { form.hidden = id !== "brief"; $("#c-sent").hidden = id !== "c-sent"; $("#c-ready").hidden = id !== "c-ready"; if (id !== "brief") $("h2", document.getElementById(id)).focus(); };
let written = "";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled || !check()) return;
  const data = Object.fromEntries(names.map((n) => [n, field(n).value.trim()]));
  const productName = data.serviceType === "Product Demo" ? PRODUCT : null;
  if (!api) {
    written = [`Name: ${data.fullName}`, `Email: ${data.email}`, `Company: ${data.company}`, `Service Type: ${data.serviceType}`, `Sent from: ${PRODUCT} page`, "", "Message:", data.message].join("\n");
    const subject = productName ? `[Hamzah LLC] Product Demo Request - ${productName}` : "[Hamzah LLC] New Contact Message";
    $("#c-text").textContent = written;
    $("#c-mail").href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(written.replaceAll("\n", "\r\n"))}`;
    show("c-ready");
    return;
  }
  button.disabled = true; button.lastChild.textContent = "Sending…"; failed.hidden = true;
  try {
    const answer = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, lang: "en", productName }) });
    if (!answer.ok) throw new Error("Contact request failed");
    form.reset(); show("c-sent"); setTimeout(() => show("brief"), 8000);
  } catch { failed.hidden = false; }
  button.disabled = false; button.lastChild.textContent = "Send the brief";
});
copies($("#c-copy"), () => written, "Copied");
$("#c-edit").addEventListener("click", () => { show("brief"); field("message").focus(); });
}
