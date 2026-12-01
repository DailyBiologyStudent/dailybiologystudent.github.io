const T = {
  en: {
    h1: "Jobs, Masters, PhDs and old exams for biology students",
    lead: "Every offer and every past exam I share on Instagram, in one place you can search and filter. Check the deadline, then apply through the original link.",
    search: "Search title, university, topic", sortNew: "Newest first", sortDeadline: "Closest deadline",
    all: "All", job: "Jobs", master: "Masters", phd: "PhDs", exam: "Old exams",
    kJob: "Job", kMaster: "Master", kPhd: "PhD", kExam: "Old exam",
    open: "Open offer", download: "Open exam", closed: "Closed", noDeadline: "No deadline",
    left: (n) => n === 0 ? "Last day" : n + (n === 1 ? " day left" : " days left"),
    by: (d) => "Deadline " + d, none: "Nothing matches. Try another word or category.",
    sample: "These are sample listings so you can see the layout. Replace them in the OFFERS list at the top of the page script.",
    shareH: "Found an offer or an exam others need?", shareP: "Send it to me by Instagram DM with the link and the deadline. I check each one before it goes on the site.",
    shareBtn: "Message me on Instagram", foot: "Always confirm details and deadlines on the official page before applying.", follow: "Follow on Instagram", sw: "FR"
  },
  fr: {
    h1: "Emplois, Masters, Doctorats et anciens examens pour étudiants en biologie",
    lead: "Toutes les offres et tous les anciens examens que je partage sur Instagram, au même endroit, avec recherche et filtres. Vérifie la date limite, puis postule via le lien officiel.",
    search: "Titre, université, thème", sortNew: "Plus récents", sortDeadline: "Date limite proche",
    all: "Tout", job: "Emplois", master: "Masters", phd: "Doctorats", exam: "Anciens examens",
    kJob: "Emploi", kMaster: "Master", kPhd: "Doctorat", kExam: "Ancien examen",
    open: "Voir l'offre", download: "Ouvrir l'examen", closed: "Clôturé", noDeadline: "Sans date limite",
    left: (n) => n === 0 ? "Dernier jour" : n + (n === 1 ? " jour restant" : " jours restants"),
    by: (d) => "Date limite " + d, none: "Aucun résultat. Essaie un autre mot ou une autre catégorie.",
    sample: "Ce sont des exemples pour voir la mise en page. Remplace-les dans la liste OFFERS en haut du script.",
    shareH: "Tu as trouvé une offre ou un examen utile ?", shareP: "Envoie-le moi en message privé sur Instagram avec le lien et la date limite. Je vérifie chaque envoi avant de le publier.",
    shareBtn: "Écris-moi sur Instagram", foot: "Vérifie toujours les détails et les dates sur la page officielle avant de postuler.", follow: "Suivre sur Instagram", sw: "EN"
  }
};
const KINDS = ["job", "master", "phd", "exam"];
const KIND_KEY = { job: "kJob", master: "kMaster", phd: "kPhd", exam: "kExam" };
const state = { lang: "en", tab: "all", q: "", sort: "new" };
try { const s = localStorage.getItem("dbs-lang"); if (s === "fr" || s === "en") state.lang = s; } catch (e) {}

const $ = (id) => document.getElementById(id);
function el(tag, props, kids) {
  const n = document.createElement(tag);
  if (props) for (const k in props) {
    if (k === "text") n.textContent = props[k];
    else if (k === "class") n.className = props[k];
    else n.setAttribute(k, props[k]);
  }
  (kids || []).forEach((c) => n.appendChild(c));
  return n;
}
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
function daysLeft(deadline) {
  if (!deadline) return null;
  const [y, m, d] = deadline.split("-").map(Number);
  return Math.round((new Date(y, m - 1, d) - today()) / 86400000);
}
function fmt(deadline) {
  const [y, m, d] = deadline.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(state.lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function applyI18n() {
  const t = T[state.lang];
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => { const v = t[n.dataset.i18n]; if (typeof v === "string") { if (n.querySelector("mark")) return; n.textContent = v; } });
  $("q").placeholder = t.search;
  $("sort").options[0].textContent = t.sortNew;
  $("sort").options[1].textContent = t.sortDeadline;
  $("lang").textContent = t.sw;
  $("follow").textContent = t.follow;
  // headline keeps its highlighted phrase
  const h = $("top").querySelector("h1");
  const phrase = state.lang === "fr" ? "anciens examens" : "old exams";
  const full = t.h1, i = full.indexOf(phrase);
  h.textContent = "";
  h.append(full.slice(0, i), el("mark", { text: phrase }), full.slice(i + phrase.length));
}

function buildTabs() {
  const t = T[state.lang];
  const box = $("tabs");
  box.textContent = "";
  ["all"].concat(KINDS).forEach((k) => {
    const b = el("button", { class: "tab", type: "button", text: t[k], "aria-pressed": String(state.tab === k) });
    b.addEventListener("click", () => { state.tab = k; render(); });
    box.appendChild(b);
  });
}

function visible() {
  const q = state.q.trim().toLowerCase();
  let list = OFFERS.filter((o) => (state.tab === "all" || o.type === state.tab) &&
    (!q || [o.title, o.org, o.place, o.note, (o.tags || []).join(" ")].join(" ").toLowerCase().includes(q)));
  if (state.sort === "deadline") {
    list.sort((a, b) => {
      const da = daysLeft(a.deadline), db = daysLeft(b.deadline);
      const ra = da === null ? 1e9 : da < 0 ? 1e8 - da : da;
      const rb = db === null ? 1e9 : db < 0 ? 1e8 - db : db;
      return ra - rb;
    });
  } else list.sort((a, b) => (b.added || "").localeCompare(a.added || ""));
  return list;
}

function card(o) {
  const t = T[state.lang];
  const dl = daysLeft(o.deadline);
  const isClosed = dl !== null && dl < 0;
  const c = el("article", { class: "card" + (isClosed ? " closed" : ""), "data-type": o.type });
  const pill = isClosed ? el("span", { class: "pill", text: t.closed })
    : dl === null ? (o.type === "exam" ? null : el("span", { class: "pill", text: t.noDeadline }))
    : el("span", { class: "pill" + (dl <= 14 ? " soon" : ""), text: dl <= 30 ? t.left(dl) : t.by(fmt(o.deadline)) });
  c.appendChild(el("div", { class: "row" }, [el("span", { class: "kind", text: t[KIND_KEY[o.type]] })].concat(pill ? [pill] : [])));
  c.appendChild(el("h3", { text: o.title }));
  c.appendChild(el("p", { class: "org", text: [o.org, o.place].filter(Boolean).join(" · ") }));
  if (o.note) c.appendChild(el("p", { class: "note", text: o.note }));
  if (o.tags && o.tags.length) c.appendChild(el("div", { class: "tags" }, o.tags.map((g) => el("span", { class: "tag", text: g }))));
  const a = el("a", { class: "btn primary", href: o.sample ? "#" : o.link, text: o.type === "exam" ? t.download : t.open });
  if (o.sample) a.setAttribute("aria-disabled", "true");
  else { a.target = "_blank"; a.rel = "noopener"; }
  a.addEventListener("click", (e) => { if (o.sample) e.preventDefault(); });
  c.appendChild(a);
  return c;
}

function render() {
  const t = T[state.lang];
  buildTabs();
  const list = visible();
  const grid = $("grid");
  grid.textContent = "";
  if (!list.length) grid.appendChild(el("p", { class: "empty", text: t.none }));
  list.forEach((o) => grid.appendChild(card(o)));
  const cnt = $("counts");
  cnt.textContent = "";
  KINDS.forEach((k) => {
    const n = OFFERS.filter((o) => o.type === k).length;
    cnt.appendChild(el("span", { class: "count" }, [el("b", { text: String(n) }), document.createTextNode(" " + t[k].toLowerCase())]));
  });
  $("sampleNote").hidden = !OFFERS.some((o) => o.sample);
}

$("q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("lang").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "fr" : "en";
  try { localStorage.setItem("dbs-lang", state.lang); } catch (e) {}
  applyI18n(); render();
});
applyI18n();
render();
