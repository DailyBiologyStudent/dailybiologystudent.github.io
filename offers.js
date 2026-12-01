/* ============ EDIT HERE ============
   One object per listing. Add, remove or change entries, then save.
   type: "job" | "master" | "phd" | "exam"
   added: YYYY-MM-DD (used for "Newest first")
   deadline: YYYY-MM-DD, or "" when there is none (exams)
   link: full https:// address of the official page or file
   Remove "sample: true" from real entries. */
const OFFERS = [
  { type: "job", title: "Paid quality control internship", org: "SCANDIMAR SA (food industry)", place: "Mohammedia, Zone Industrielle Sud-Ouest", deadline: "", added: "2026-12-01", tags: ["Internship", "Paid", "Quality control", "Food industry", "Bac+2 / Bac+3"], note: "Paid internship under a school agreement. Open to Bac+2 or Bac+3 students in quality, food processing, biology or a similar field. Tasks include checking raw materials and finished products, following hygiene and good manufacturing practices, and tracking non-conformities.", link: "https://www.linkedin.com/jobs/view/4493671323/" },
  { type: "job", title: "Research assistant, plant molecular biology", org: "Example Research Institute", place: "Rabat", deadline: "2027-02-15", added: "2026-11-28", tags: ["Lab", "PCR", "Full time"], note: "Two-year contract. Master's degree in biology or biotechnology required.", link: "#", sample: true },
  { type: "job", title: "Biology teacher, secondary school", org: "Example Private School", place: "Casablanca", deadline: "2027-01-20", added: "2026-11-20", tags: ["Teaching", "French"], note: "Teaching licence preferred. Start in February.", link: "#", sample: true },
  { type: "job", title: "Junior bioinformatician (R)", org: "Example Biotech", place: "Remote", deadline: "2026-11-30", added: "2026-11-10", tags: ["R", "Data", "Remote"], note: "Experience with RNA-seq or similar data is a plus.", link: "#", sample: true },
  { type: "master", title: "Master in Biotechnology and Health", org: "Example Faculty of Sciences", place: "Morocco", deadline: "2027-07-10", added: "2026-11-27", tags: ["Master", "Biotech", "Free tuition"], note: "Selection on file review, then interview. Open to Licence holders in biology.", link: "#", sample: true },
  { type: "master", title: "Erasmus Mundus joint master, ecology", org: "Example European consortium", place: "Europe", deadline: "2027-01-15", added: "2026-11-22", tags: ["Scholarship", "Abroad", "English"], note: "Scholarship covers tuition and a monthly allowance.", link: "#", sample: true },
  { type: "phd", title: "Funded PhD, microbiome and antibiotic resistance", org: "Example University", place: "France", deadline: "2027-03-01", added: "2026-11-25", tags: ["Funded", "Microbiology", "3 years"], note: "Contract with salary. Master's degree in microbiology or related field.", link: "#", sample: true },
  { type: "phd", title: "PhD position, conservation genetics", org: "Example Research Centre", place: "Morocco", deadline: "2027-04-30", added: "2026-11-18", tags: ["Genetics", "Field work"], note: "Includes field campaigns in the Atlas region.", link: "#", sample: true },
  { type: "exam", title: "Biochimie S5, examen final", org: "Example Faculty of Sciences", place: "Licence, 2023", deadline: "", added: "2026-11-26", tags: ["Licence", "S5", "Biochimie", "2023"], note: "Exam paper with corrected answers.", link: "#", sample: true },
  { type: "exam", title: "Génétique S4, rattrapage", org: "Example Faculty of Sciences", place: "Licence, 2022", deadline: "", added: "2026-11-21", tags: ["Licence", "S4", "Génétique", "2022"], note: "Exam paper only.", link: "#", sample: true },
  { type: "exam", title: "Master entrance exam, microbiologie", org: "Example Faculty of Sciences", place: "Master, 2024", deadline: "", added: "2026-11-15", tags: ["Master", "Concours", "Microbiologie", "2024"], note: "Past entrance test with answer key.", link: "#", sample: true }
];
const IG_URL = "https://www.instagram.com/dailybiologystudent/";
/* =================================== */
