const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const jobs = [...document.querySelectorAll<HTMLDetailsElement>(".job")];
const expand = find("#expand");
const allOpen = () => jobs.every((job) => job.open);
function label() {
  find("#expand span").textContent = (
    allOpen() ? expand.dataset.close : expand.dataset.open
  )!;
}
jobs.forEach((job) => job.addEventListener("toggle", label));
expand.onclick = () => {
  const next = !allOpen();
  jobs.forEach((job) => (job.open = next));
  label();
};
const nav = find("nav"),
  menu = find(".menu"),
  download = find<HTMLDetailsElement>(".download");
function showMenu(show: boolean) {
  nav.classList.toggle("visible", show);
  menu.setAttribute("aria-expanded", String(show));
}
menu.onclick = () => {
  const open = !nav.classList.contains("visible");
  showMenu(open);
  if (open) find("nav a").focus();
};
document.addEventListener("click", (e) => {
  const target = e.target as Element;
  if (!target.closest(".menu")) showMenu(false);
  if (!target.closest(".download summary")) download.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (download.open) {
    download.open = false;
    find(".download summary").focus();
  }
  if (nav.classList.contains("visible")) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (e) => {
  const el = e.target as Element;
  if (!el.closest("header")) showMenu(false);
  if (!el.closest(".download")) download.open = false;
});
document.querySelectorAll<HTMLButtonElement>("[data-zoom]").forEach((btn) => {
  const dialog = find<HTMLDialogElement>("#" + btn.dataset.zoom);
  btn.onclick = () => dialog.showModal();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
});
const pt = document.documentElement.lang === "pt-BR";
find("#copy").onclick = async () => {
  const message = find(".email [role=status]");
  const email = find(".email a");
  try {
    await navigator.clipboard.writeText(email.innerText);
    message.textContent = pt ? "Copiado!" : "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent = pt ? "E-mail selecionado" : "Email selected";
  }
  setTimeout(() => (message.textContent = ""), 3000);
};
let folded: HTMLDetailsElement[] = [];
window.addEventListener("beforeprint", () => {
  folded = [
    ...document.querySelectorAll<HTMLDetailsElement>(
      ".job:not([open]),.case:not([open])",
    ),
  ];
  folded.forEach((item) => (item.open = true));
  download.open = false;
});
window.addEventListener("afterprint", () =>
  folded.forEach((item) => (item.open = false)),
);
document
  .querySelectorAll<HTMLButtonElement>("[data-print]")
  .forEach((b) => (b.onclick = () => window.print()));

// Only allow known campaign tags. Keep them in links, never in local storage.
const campaign = new URLSearchParams();
const query = new URLSearchParams(location.search);
for (const key of [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
]) {
  const value = query.get(key);
  if (value && /^[\p{L}\d ._-]{1,80}$/u.test(value)) campaign.set(key, value);
}
function setLanguageLinks() {
  document.querySelectorAll<HTMLAnchorElement>(".lang a").forEach((link) => {
    link.search = campaign.toString();
    link.hash = location.hash;
  });
}
setLanguageLinks();
window.addEventListener("hashchange", setLanguageLinks);
const endpoint = document.documentElement.dataset.analytics;
function track(event: string) {
  if (
    !endpoint ||
    !/^\/[a-z0-9/_-]+$/i.test(endpoint) ||
    endpoint.startsWith("//") ||
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  )
    return;
  const referrer = document.referrer ? new URL(document.referrer).hostname : "";
  const body = JSON.stringify({
    event,
    page: location.pathname,
    referrer,
    ...Object.fromEntries(campaign),
  });
  fetch(endpoint, {
    method: "POST",
    body,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
  }).catch(() => {});
}
// The host's consent manager must explicitly enable collection on each page.
let consent = false;
window.addEventListener("portfolio:analytics", (e) => {
  consent = (e as CustomEvent).detail === true;
  if (consent) track("pageview");
});
document.addEventListener("click", (e) => {
  const event = (e.target as Element).closest<HTMLElement>("[data-event]")
    ?.dataset.event;
  if (consent && event) track(event);
});
