const T = {
  en: {
    follow: "Follow on Instagram",
    h1: "Find your next step in biology",
    lead: "Jobs, internships, Licence, Master and PhD offers, concours, old exams and courses for biology students in Morocco. Pick a category, check the deadline, apply on the official page.",
    cta: "Browse offers",
    catsTitle: "What are you looking for?",
    search: "Search title, university, topic", sortNew: "Newest first", sortDeadline: "Closest deadline",
    kinds: { job: "Jobs", internship: "Internships", licence: "Licence", master: "Master", phd: "PhD", concours: "Concours", exam: "Old exams", course: "Courses" },
    kind1: { job: "Job", internship: "Internship", licence: "Licence", master: "Master", phd: "PhD", concours: "Concours", exam: "Old exam", course: "Course" },
    openOffer: "Open offer", openExam: "Open exam", openCourse: "Open course",
    closed: "Closed", noDeadline: "No deadline", sponsored: "Sponsored", example: "Example",
    left: (n) => n === 0 ? "Last day" : n + (n === 1 ? " day left" : " days left"),
    by: (d) => "Deadline " + d,
    count: (n) => n === 1 ? "1 result" : n + " results",
    none: "Nothing matches. Try another word or category.",
    clear: "Show everything",
    sample: "Listings marked Example are samples that show the layout. Replace them in offers.js.",
    shareH: "Found an offer or an exam others need?",
    shareP: "Send it to me by Instagram DM with the link and the deadline. I check each one before it goes on the site.",
    shareBtn: "Message me on Instagram",
    foot: "Always confirm details and deadlines on the official page before applying."
  },
  fr: {
    follow: "Suivre sur Instagram",
    h1: "Trouve ta prochaine étape en biologie",
    lead: "Emplois, stages, offres de Licence, Master et Doctorat, concours, anciens examens et cours pour les étudiants en biologie au Maroc. Choisis une catégorie, vérifie la date limite, postule sur la page officielle.",
    cta: "Voir les offres",
    catsTitle: "Que cherches-tu ?",
    search: "Titre, université, thème", sortNew: "Plus récents", sortDeadline: "Date limite proche",
    kinds: { job: "Emplois", internship: "Stages", licence: "Licence", master: "Master", phd: "Doctorat", concours: "Concours", exam: "Anciens concours", course: "Cours" },
    kind1: { job: "Emploi", internship: "Stage", licence: "Licence", master: "Master", phd: "Doctorat", concours: "Concours", exam: "Ancien concours", course: "Cours" },
    openOffer: "Voir l'offre", openExam: "Ouvrir le sujet", openCourse: "Ouvrir le cours",
    closed: "Clôturé", noDeadline: "Sans date limite", sponsored: "Sponsorisé", example: "Exemple",
    left: (n) => n === 0 ? "Dernier jour" : n + (n === 1 ? " jour restant" : " jours restants"),
    by: (d) => "Date limite " + d,
    count: (n) => n === 1 ? "1 résultat" : n + " résultats",
    none: "Aucun résultat. Essaie un autre mot ou une autre catégorie.",
    clear: "Tout afficher",
    sample: "Les annonces marquées Exemple sont des modèles pour voir la mise en page. Remplace-les dans offers.js.",
    shareH: "Tu as trouvé une offre ou un examen utile ?",
    shareP: "Envoie-le moi en message privé sur Instagram avec le lien et la date limite. Je vérifie chaque envoi avant de le publier.",
    shareBtn: "Écris-moi sur Instagram",
    foot: "Vérifie toujours les détails et les dates sur la page officielle avant de postuler."
  }
};
T.dar = Object.assign({}, T.fr, {
  follow: "T abonnaw f Instagram",
  h1: "Ktachef chno moumkin dir",
  lead: "Khdma, Stage, Les offres dial Licence, Master o Doctorat, les concours, les exams l9dam, les cours dial les etudiants d biologie f Mghrib. Khtar chno khask, chouf akhir ajal o df3 f la page officiel.",
  cta: "9lb ela l offre l mounassiba lik",
  catsTitle: "Chno khassek?",
  kinds: { job: "Khdma", internship: "Stage", licence: "Licence", master: "Master", phd: "Doctorat", concours: "Les concours", exam: "Les anciens concours", course: "Les cours" },
  kind1: { job: "Khdma", internship: "Stage", licence: "Licence", master: "Master", phd: "Doctorat", concours: "Concours", exam: "Ancien concours", course: "Cours" },
  shareH: "Bghito t partagiw meaya chi offre / exam sifto li msg f Instagram",
  shareP: "",
  shareBtn: "Twasslo meaya f Instagram",
  foot: "Chouf akhir ajal o df3 f la page officiel."
});
const KINDS = ["job", "internship", "licence", "master", "phd", "concours", "exam", "course"];
const state = { lang: "dar", type: "all", q: "", sort: "new" };
try { const s = localStorage.getItem("dbs-lang"); if (s === "fr" || s === "en" || s === "dar") state.lang = s; } catch (e) {}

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
  return new Date(y, m - 1, d).toLocaleDateString(state.lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

function applyI18n() {
  const t = T[state.lang];
  document.documentElement.lang = state.lang === "dar" ? "ary-Latn" : state.lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => { const v = t[n.dataset.i18n]; if (typeof v === "string") n.textContent = v; });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => { n.placeholder = t[n.dataset.i18nPh]; });
  $("sort").options[0].textContent = t.sortNew;
  $("sort").options[1].textContent = t.sortDeadline;
  document.querySelectorAll(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
}

function buildDishes() {
  const t = T[state.lang];
  const box = $("dishes");
  box.textContent = "";
  KINDS.forEach((k) => {
    const b = el("button", { class: "dish", type: "button", "data-type": k, "aria-pressed": String(state.type === k) }, [
      el("span", { class: "dish-label", text: t.kinds[k] })
    ]);
    b.addEventListener("click", () => { state.type = state.type === k ? "all" : k; render(); });
    box.appendChild(b);
  });
}

function view(o) {
  return state.lang === "en" && o.en ? Object.assign({}, o, o.en) : o;
}

function visible() {
  const q = state.q.trim().toLowerCase();
  const list = OFFERS.filter((o) => (state.type === "all" || o.type === state.type) &&
    (!q || [o, o.en || {}].map((v) => [v.title, v.org, v.place, v.note, (v.tags || []).join(" ")].join(" ")).join(" ").toLowerCase().includes(q)));
  const rank = (o) => {
    const d = daysLeft(o.deadline);
    return d === null ? 1e9 : d < 0 ? 1e8 - d : d;
  };
  const isDone = (o) => !!o.closed || (daysLeft(o.deadline) !== null && daysLeft(o.deadline) < 0);
  list.sort((a, b) => {
    if (isDone(a) !== isDone(b)) return isDone(a) ? 1 : -1;
    if (!!b.sponsored !== !!a.sponsored) return a.sponsored ? -1 : 1;
    if (state.sort === "deadline") return rank(a) - rank(b);
    return (b.added || "").localeCompare(a.added || "");
  });
  return list;
}

function card(src) {
  const t = T[state.lang];
  const o = view(src);
  const dl = daysLeft(o.deadline);
  const isClosed = !!src.closed || (dl !== null && dl < 0);
  const c = el("article", { class: "card" + (isClosed ? " closed" : ""), "data-type": o.type });
  const pills = el("div", { class: "pills" });
  if (o.sponsored) pills.appendChild(el("span", { class: "pill sponsor", text: t.sponsored }));
  if (o.sample) pills.appendChild(el("span", { class: "pill sample", text: t.example }));
  if (isClosed) pills.appendChild(el("span", { class: "pill", text: t.closed }));
  else if (dl !== null) pills.appendChild(el("span", { class: "pill" + (dl <= 14 ? " soon" : ""), text: dl <= 30 ? t.left(dl) : t.by(fmt(o.deadline)) }));
  else if (o.type !== "exam" && o.type !== "course") pills.appendChild(el("span", { class: "pill", text: t.noDeadline }));
  c.appendChild(el("div", { class: "card-top" }, [el("span", { class: "kind", text: t.kind1[o.type] }), pills]));
  c.appendChild(el("h3", { text: o.title }));
  if (o.org) c.appendChild(el("p", { class: "org", text: o.org }));
  if (o.place) c.appendChild(el("p", { class: "place", text: o.place }));
  if (o.note) c.appendChild(el("p", { class: "note", text: o.note }));
  if (o.tags && o.tags.length) c.appendChild(el("div", { class: "tags" }, o.tags.map((g) => el("span", { class: "tag", text: g }))));
  const label = o.type === "exam" ? t.openExam : o.type === "course" ? t.openCourse : t.openOffer;
  const a = el("a", { class: "btn primary", href: o.sample ? "#" : o.link, text: label });
  if (o.sample) a.setAttribute("aria-disabled", "true");
  else { a.target = "_blank"; a.rel = "noopener"; }
  a.addEventListener("click", (e) => { if (o.sample) e.preventDefault(); });
  c.appendChild(a);
  return c;
}

function render() {
  const t = T[state.lang];
  buildDishes();
  const list = visible();
  const grid = $("grid");
  grid.textContent = "";
  if (!list.length) grid.appendChild(el("p", { class: "empty", text: t.none }));
  list.forEach((o) => grid.appendChild(card(o)));
  $("resultCount").textContent = t.count(list.length);
  $("clear").hidden = state.type === "all" && !state.q.trim();
  $("sampleNote").hidden = !OFFERS.some((o) => o.sample);
}

$("q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("clear").addEventListener("click", () => { state.type = "all"; state.q = ""; $("q").value = ""; render(); });
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => {
  state.lang = b.dataset.lang;
  try { localStorage.setItem("dbs-lang", state.lang); } catch (e) {}
  applyI18n(); render();
}));
applyI18n();
render();
