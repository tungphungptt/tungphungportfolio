(() => {
const params = new URLSearchParams(window.location.search);
const previewTheme = params.get("theme");
if (previewTheme === "light" || previewTheme === "dark") {
document.documentElement.setAttribute("data-theme", previewTheme);
}
const navLinks = Array.from(document.querySelectorAll(".top-nav a[href^='#'], .mobile-taskbar a[href^='#']"));
const sections = ["overview", "projects", "publications", "skills", "experience"]
.map((id) => document.getElementById(id))
.filter(Boolean);
function setCurrent(id) {
navLinks.forEach((a) => {
if (a.getAttribute("href").slice(1) === id) a.setAttribute("aria-current", "true");
else a.removeAttribute("aria-current");
});
}
if ("IntersectionObserver" in window && sections.length) {
const io = new IntersectionObserver(
(entries) => {
const visible = entries
.filter((en) => en.isIntersecting)
.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
if (visible.length) setCurrent(visible[0].target.id);
},
{ rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
);
sections.forEach((sec) => io.observe(sec));
}
document.querySelectorAll("[data-email]").forEach((btn) => {
btn.addEventListener("click", async () => {
const email = btn.getAttribute("data-email") || "";
const orig = btn.textContent;
try {
await navigator.clipboard.writeText(email);
btn.textContent = "Copied ✓";
setTimeout(() => { btn.textContent = orig; }, 1800);
} catch {
window.location.href = "mailto:" + email;
}
});
});
const seg = document.getElementById("project-filter");
const cards = Array.from(document.querySelectorAll(".project-card"));
if (seg && cards.length) {
seg.addEventListener("click", (e) => {
const btn = e.target.closest("button[data-filter]");
if (!btn) return;
const filter = btn.getAttribute("data-filter");
seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
cards.forEach((card) => {
const match = filter === "all" || card.getAttribute("data-category") === filter;
card.classList.toggle("is-hidden", !match);
});
});
}
const backdrop = document.getElementById("modal-backdrop");
const sheetTitle = document.getElementById("sheet-title");
const sheetSubtitle = document.getElementById("sheet-subtitle");
const sheetBody = document.getElementById("sheet-body");
const closeBtn = document.getElementById("sheet-close");
function openSheet(title, subtitle, bodyHtml) {
if (!backdrop) return;
sheetTitle.textContent = title;
sheetSubtitle.textContent = subtitle || "";
sheetBody.innerHTML = bodyHtml;
backdrop.classList.add("open");
backdrop.setAttribute("aria-hidden", "false");
closeBtn?.focus();
}
function closeSheet() {
if (!backdrop) return;
backdrop.classList.remove("open");
backdrop.setAttribute("aria-hidden", "true");
}
closeBtn?.addEventListener("click", closeSheet);
backdrop?.addEventListener("click", (e) => { if (e.target === backdrop) closeSheet(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop?.classList.contains("open")) closeSheet(); });
const projDataEl = document.getElementById("portfolio-projects-data");
const projectsMap = projDataEl ? JSON.parse(projDataEl.textContent) : {};
document.querySelectorAll("[data-project-id]").forEach((btn) => {
btn.addEventListener("click", () => {
const id = btn.getAttribute("data-project-id");
const pr = projectsMap[id];
if (!pr) return;
const listHtml = (pr.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("");
const techStr = (pr.technologies || []).map((t) => esc(t)).join(" · ");
const linksHtml = [
pr.repo_url ? `<a class="pill-btn pill-btn--sm" href="${esc(pr.repo_url)}" target="_blank" rel="noopener">Open Repository ↗</a>` : "",
pr.demo_url ? `<a class="pill-btn pill-btn--solid pill-btn--sm" href="${esc(pr.demo_url)}" target="_blank" rel="noopener">Open Demo ↗</a>` : "",
].filter(Boolean).join(" ");
openSheet(
pr.title,
`${pr.subtitle || ""} · ${pr.period || ""}`,
`<ul class="spec-bullets" style="margin-top:0;">${listHtml}</ul>` +
(techStr ? `<div class="case-tech-line" style="margin-top:14px;">${techStr}</div>` : "") +
(linksHtml ? `<div style="margin-top:18px; display:flex; gap:10px; flex-wrap:wrap;">${linksHtml}</div>` : "")
);
});
});
function esc(s) {
return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}
})();
