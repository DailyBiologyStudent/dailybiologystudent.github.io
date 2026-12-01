/* ============ EDIT HERE ============
   One object per listing, written in the language of the ORIGINAL offer
   (title, org, place, note, tags). Darija and French visitors see this text as shared.
   en: { ... }   the English translation. English visitors see these fields instead.
                 Leave "en" out when the original offer is already in English.
                 Any field you leave out of "en" falls back to the original.
   type: "job" | "internship" | "licence" | "master" | "phd" | "concours" | "exam" | "course"
   added: YYYY-MM-DD (used for "Newest first")
   deadline: YYYY-MM-DD, or "" when there is none (exams, courses)
   closed: true   marks an offer that no longer accepts applications (shown dimmed, at the end).
   link: full https:// address of the official page or file
   sample: true   marks an example listing. Delete this word from real entries.
   sponsored: true   shows a "Sponsored" label. Use it only when someone paid to be featured. */
const OFFERS = [
  { type: "internship", title: "Offre de stage rémunéré, contrôle qualité", org: "SCANDIMAR SA (agroalimentaire)", place: "Mohammedia, Zone Industrielle Sud-Ouest", deadline: "", closed: true, added: "2026-12-01", tags: ["Rémunéré", "Contrôle qualité", "Agroalimentaire", "Bac+2 / Bac+3"], note: "Stage rémunéré et conventionné au sein du service Qualité. Ouvert aux étudiants Bac+2 ou Bac+3 en qualité, agroalimentaire, biologie ou domaine similaire. Missions : contrôle de conformité des matières premières et des produits finis, respect de l'hygiène et des bonnes pratiques de fabrication, suivi des fiches de contrôle et des non-conformités. Une première expérience dans l'agroalimentaire est un atout.", link: "https://www.linkedin.com/jobs/view/4493671323/",
    en: { title: "Paid quality control internship", org: "SCANDIMAR SA (food industry)", tags: ["Paid", "Quality control", "Food industry", "Bac+2 / Bac+3"], note: "Paid internship under a school agreement, in the Quality department. Open to Bac+2 or Bac+3 students in quality, food processing, biology or a similar field. Tasks include checking raw materials and finished products, following hygiene and good manufacturing practices, and tracking control sheets and non-conformities. Previous experience in the food industry is a plus." } },

  { type: "job", title: "Assistant de recherche, biologie moléculaire des plantes", org: "Example Research Institute", place: "Rabat", deadline: "2027-02-15", added: "2026-11-28", tags: ["Laboratoire", "PCR", "Temps plein"], note: "Contrat de deux ans. Master en biologie ou biotechnologie exigé.", link: "#", sample: true,
    en: { title: "Research assistant, plant molecular biology", tags: ["Lab", "PCR", "Full time"], note: "Two-year contract. Master's degree in biology or biotechnology required." } },
  { type: "job", title: "Professeur de biologie, lycée", org: "Example Private School", place: "Casablanca", deadline: "2027-01-20", added: "2026-11-20", tags: ["Enseignement", "Français"], note: "Licence d'enseignement souhaitée. Début en février.", link: "#", sample: true,
    en: { title: "Biology teacher, secondary school", tags: ["Teaching", "French"], note: "Teaching licence preferred. Start in February." } },
  { type: "job", title: "Bio-informaticien junior (R)", org: "Example Biotech", place: "Télétravail", deadline: "2026-11-30", added: "2026-11-10", tags: ["R", "Données", "Télétravail"], note: "Une expérience avec des données RNA-seq ou similaires est un plus.", link: "#", sample: true,
    en: { title: "Junior bioinformatician (R)", place: "Remote", tags: ["R", "Data", "Remote"], note: "Experience with RNA-seq or similar data is a plus." } },
  { type: "licence", title: "Licence en biologie, dossier de candidature", org: "Example Faculty of Sciences", place: "Maroc", deadline: "2027-07-15", added: "2026-11-24", tags: ["Licence", "Biologie", "Bac requis"], note: "Candidature en ligne après les résultats du baccalauréat. Vérifie sur la page de la faculté les documents demandés.", link: "#", sample: true,
    en: { title: "Licence in Biology, application file", place: "Morocco", tags: ["Licence", "Biology", "Bac required"], note: "Apply online after the baccalauréat results. Check the faculty page for the required documents." } },
  { type: "master", title: "Master en Biotechnologie et Santé", org: "Example Faculty of Sciences", place: "Maroc", deadline: "2027-07-10", added: "2026-11-27", tags: ["Master", "Biotech", "Frais gratuits"], note: "Sélection sur dossier, puis entretien. Ouvert aux titulaires d'une Licence en biologie.", link: "#", sample: true,
    en: { title: "Master in Biotechnology and Health", place: "Morocco", tags: ["Master", "Biotech", "Free tuition"], note: "Selection on file review, then interview. Open to Licence holders in biology." } },
  { type: "master", title: "Master conjoint Erasmus Mundus, écologie", org: "Example European consortium", place: "Europe", deadline: "2027-01-15", added: "2026-11-22", tags: ["Bourse", "Étranger", "Anglais"], note: "La bourse couvre les frais de scolarité et une allocation mensuelle.", link: "#", sample: true,
    en: { title: "Erasmus Mundus joint master, ecology", tags: ["Scholarship", "Abroad", "English"], note: "Scholarship covers tuition and a monthly allowance." } },
  { type: "phd", title: "Doctorat financé, microbiome et résistance aux antibiotiques", org: "Example University", place: "France", deadline: "2027-03-01", added: "2026-11-25", tags: ["Financé", "Microbiologie", "3 ans"], note: "Contrat avec salaire. Master en microbiologie ou domaine proche.", link: "#", sample: true,
    en: { title: "Funded PhD, microbiome and antibiotic resistance", tags: ["Funded", "Microbiology", "3 years"], note: "Contract with salary. Master's degree in microbiology or a related field." } },
  { type: "phd", title: "Poste de doctorant, génétique de la conservation", org: "Example Research Centre", place: "Maroc", deadline: "2027-04-30", added: "2026-11-18", tags: ["Génétique", "Terrain"], note: "Inclut des campagnes de terrain dans la région de l'Atlas.", link: "#", sample: true,
    en: { title: "PhD position, conservation genetics", place: "Morocco", tags: ["Genetics", "Field work"], note: "Includes field campaigns in the Atlas region." } },
  { type: "concours", title: "Concours d'accès, Master en Microbiologie", org: "Example Faculty of Sciences", place: "Maroc", deadline: "2027-06-20", added: "2026-11-23", tags: ["Concours", "Master", "Épreuve écrite"], note: "Épreuve écrite suivie d'un entretien. Les anciens sujets sont dans la catégorie Examens.", link: "#", sample: true,
    en: { title: "Entrance concours, Master in Microbiology", place: "Morocco", tags: ["Concours", "Master", "Written test"], note: "Written test followed by an interview. Past papers are in Old exams." } },
  { type: "exam", title: "Biochimie S5, examen final", org: "Example Faculty of Sciences", place: "Licence, 2023", deadline: "", added: "2026-11-26", tags: ["Licence", "S5", "Biochimie", "2023"], note: "Sujet d'examen avec corrigé.", link: "#", sample: true,
    en: { title: "Biochemistry S5, final exam", tags: ["Licence", "S5", "Biochemistry", "2023"], note: "Exam paper with corrected answers." } },
  { type: "exam", title: "Génétique S4, rattrapage", org: "Example Faculty of Sciences", place: "Licence, 2022", deadline: "", added: "2026-11-21", tags: ["Licence", "S4", "Génétique", "2022"], note: "Sujet seul, sans corrigé.", link: "#", sample: true,
    en: { title: "Genetics S4, resit exam", tags: ["Licence", "S4", "Genetics", "2022"], note: "Exam paper only." } },
  { type: "exam", title: "Concours d'entrée en Master, microbiologie", org: "Example Faculty of Sciences", place: "Master, 2024", deadline: "", added: "2026-11-15", tags: ["Master", "Concours", "Microbiologie", "2024"], note: "Ancien sujet avec corrigé.", link: "#", sample: true,
    en: { title: "Master entrance exam, microbiology", tags: ["Master", "Concours", "Microbiology", "2024"], note: "Past entrance test with answer key." } },
  { type: "course", title: "Introduction à R pour les étudiants en biologie", org: "Example video course", place: "YouTube", deadline: "", added: "2026-11-19", tags: ["R", "Statistiques", "Gratuit"], note: "Six courtes vidéos : importer les données, les nettoyer, les tracer et faire un premier test.", link: "#", sample: true,
    en: { title: "Introduction to R for biology students", tags: ["R", "Statistics", "Free"], note: "Six short videos: import data, clean it, plot it, and run a first test." } }
];
const IG_URL = "https://www.instagram.com/dailybiologystudent/";
/* =================================== */
