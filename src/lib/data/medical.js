// Medical record — medications, supplements, allergies, condition history,
// family history, and the preventive-care screening tracker.
// This is the authoritative clinical layer; lab pages reference it for context.

export const MEDICATIONS = [
  {
    name: "Rosuvastatin", dose: "40 mg", freq: "daily", started: "~May 2024",
    indication: "Long-standing high LDL",
    note: "Max-intensity statin. Abnormal lipid panels 2014, 2017, 2020, 2023, May 2024 preceded it.",
    critical: false,
  },
  {
    name: "Xarelto (rivaroxaban)", dose: "10 mg", freq: "daily", started: "2017",
    indication: "Secondary prevention — indefinite",
    note: "Following the 2017 pulmonary embolism. No NSAIDs without doctor sign-off.",
    critical: true,
  },
  {
    name: "Oral Wegovy (semaglutide)", dose: "—", freq: "daily", started: "Feb 17, 2026",
    startDate: "2026-02-17",
    indication: "Weight management",
    note: "Primary driver of the 216 → 191 lb change (DXA-verified Sep 2 2026). Use Feb 17 2026 as the era boundary on weight and lab trends.",
    critical: false,
  },
];

export const SUPPLEMENTS_CURRENT = [
  { name:"Creatine",      dose:"~5 g",  timing:"daily",           note:"Inflates serum creatinine — see eGFR interpretation" },
  { name:"Melatonin",     dose:"12 mg", timing:"nightly" },
  { name:"Magnesium",     dose:"135 mg",timing:"nightly" },
  { name:"LMNT electrolyte", dose:"1 packet", timing:"pre-workout" },
];

export const SUPPLEMENTS_STOPPED = [
  { name:"Vitamin D", stopped:"~Feb 2026", impact:"57 in Aug 2026 off supplement — higher than when supplemented. Recheck at the Feb–Mar trough." },
  { name:"DHEA",      stopped:"~Feb 2026", impact:"DHEA-S went 460 (on) → 54 (off). Native baseline was 119. Recheck ~Dec 2026." },
  { name:"Omega-3",   stopped:"~Feb 2026", impact:"Index still 6.8% (optimal) six months off it — diet alone sustains it. No restart." },
];

export const ALLERGIES = [
  {
    allergen: "Iodinated contrast media",
    reaction: "Hives and rash",
    documented: "Cedars-Sinai",
    severity: "significant",
    action: "Any contrast CT requires a premedication plan.",
  },
];

export const CONDITIONS = [
  {
    date: "2017-03-10", dateLabel: "Mar 10, 2017",
    title: "Unprovoked pulmonary embolism",
    facility: "Providence Saint John's ER",
    status: "resolved-ongoing-tx",
    severity: "major",
    detail: "Small, right lower lobe subsegmental.",
    findings: [
      "Bilateral leg ultrasound: no DVT source",
      "Full thrombophilia workup NEGATIVE — Factor V Leiden neg, prothrombin G20210A neg, protein C/S, antithrombin, antiphospholipid panel all normal",
      "Nov 1, 2017 repeat CTA: emboli still present + small pulmonary infarct → indefinite anticoagulation",
    ],
    incidental: "Celiac artery angulation suggestive of MALS — never symptomatic.",
  },
  {
    date: "2023-12-01", dateLabel: "Dec 2023",
    title: "Shingles (VZV-confirmed)",
    status: "resolved",
    severity: "moderate",
    detail: "Left occipital/temporal scalp. Treated with Valtrex, resolved.",
    findings: ["Makes me a Shingrix vaccine candidate before age 50"],
  },
  {
    date: "2024-06-05", dateLabel: "Jun 5, 2024",
    title: "Colonoscopy",
    facility: "Cedars-Sinai",
    status: "resolved",
    severity: "moderate",
    detail: "Small tubular adenoma removed (ascending colon) + benign hyperplastic rectal polyp.",
    findings: ["Surveillance colonoscopy due ~2031"],
  },
  {
    date: "2024-06-19", dateLabel: "Jun 19, 2024",
    title: "Echocardiogram",
    status: "clear",
    severity: "minor",
    detail: "EF 69%, normal pulmonary pressure (PASP 21), no residual strain from the PE, mild mitral regurgitation (insignificant).",
    findings: ["Clean — no lasting cardiac impact from the 2017 PE"],
  },
  {
    date: "2024-07-01", dateLabel: "Mid-2024",
    title: "Full-body dermatology skin check",
    status: "clear",
    severity: "minor",
    detail: "All clear.",
    findings: [],
  },
];

export const FAMILY_HISTORY = [
  {
    relation: "Grandmother", condition: "Colon cancer", ageAtDx: "80s",
    degree: "second-degree",
    risk: "mild",
    note: "Second-degree relative with late onset — mild risk factor only.",
  },
];

export const SCREENINGS = [
  {
    name: "Colonoscopy", lastDone: "Jun 2024", nextDue: "~2031",
    status: "current",
    note: "Tubular adenoma removed — 7-year surveillance interval.",
  },
  {
    name: "Skin check", lastDone: "Mid-2024", nextDue: "Annual — overdue",
    status: "overdue",
    note: "Book now. Annual cadence, last done mid-2024.",
  },
  {
    name: "Shingrix vaccine", lastDone: "Never", nextDue: "Discuss with PCP",
    status: "action",
    note: "Shingles history at 45 makes this a candidate before age 50.",
  },
  {
    name: "CAC (coronary calcium) scan", lastDone: "Never", nextDue: "Recommended",
    status: "action",
    note: "A decade of pre-statin high LDL — worth a baseline calcium score.",
  },
  {
    name: "Lp(a)", lastDone: "Jul 2024", nextDue: "Never again",
    status: "closed",
    note: "23 — normal. Genetic marker, once-in-a-lifetime test. Permanently closed.",
  },
  {
    name: "Comprehensive labs", lastDone: "Nov 23, 2026", nextDue: "~Nov 2027",
    status: "current",
    note: "Quest follow-up — COMPLETE. Every open item from the Aug panel rechecked and closed.",
  },
  {
    name: "Iron panel recheck", lastDone: "Nov 2026", nextDue: "Closed",
    status: "closed",
    note: "19% → 41% on diet alone, iron 59 → 133. No supplementation needed.",
  },
  {
    name: "DHEA-S recheck", lastDone: "Nov 2026", nextDue: "Closed",
    status: "closed",
    note: "54 → 64, back in range without restarting the supplement.",
  },
  {
    name: "Testosterone retest", lastDone: "Nov 2026", nextDue: "Closed",
    status: "closed",
    note: "459 at weight-stable maintenance, up from 413 mid-cut. Above the 400 line.",
  },
  {
    name: "ApoB + HbA1c", lastDone: "Nov 2026", nextDue: "Closed",
    status: "closed",
    note: "Both added as planned. ApoB 51 (optimal <90), HbA1c 5.6.",
  },
  {
    name: "Vitamin D recheck", lastDone: "Nov 2026", nextDue: "Optional Feb–Mar 2027",
    status: "current",
    note: "44 in November, down from the 57 summer peak — seasonal decline confirmed, still optimal with no supplement.",
  },
  {
    name: "HbA1c trend", lastDone: "Nov 2026", nextDue: "Next draw",
    status: "action",
    note: "5.2 → 5.3 → 5.4 → 5.6 over two years. Still under 5.7 and sitting against HOMA-IR 1.25, but the drift is consistent enough to track.",
  },
  {
    name: "ALT watch", lastDone: "Nov 2026", nextDue: "Next draw",
    status: "action",
    note: "41 across two consecutive draws, so not a blip. In range; GGT 18 rules out a biliary or alcohol cause.",
  },
  {
    name: "DXA body composition", lastDone: "Sep 2, 2026", nextDue: "~Sep 2027",
    status: "current",
    note: "BodySpec (GE Lunar): 14.3% BF, 155.7 lb lean. Stay on BodySpec so the next comparison is same-platform.",
  },
  {
    name: "VO2max test", lastDone: "Never", nextDue: "Purchased — pending",
    status: "pending",
    note: "Test purchased, not yet scheduled.",
  },
];

export const BP_LOG = [
  { date:"2026-08-01", dateLabel:"Aug 2026", systolic:117, diastolic:71 },
  { date:"2024-06-19", dateLabel:"Jun 2024", systolic:114, diastolic:74 },
  { date:"2023-12-01", dateLabel:"Dec 2023", systolic:120, diastolic:77 },
];

// Interpretation lenses applied to lab values across the dashboard. Each one
// names the confounder so a value isn't read as a lifestyle signal when a drug
// or supplement explains it.
export const LAB_CONTEXT = {
  lipids: {
    title: "ApoB confirms it — best panel on record",
    body: "Nov '26: LDL 54, ApoB 51, HDL 68, triglycerides 67, non-HDL 68, LDL/HDL 0.8. ApoB was added to this draw as planned and came back at 51 against an optimal threshold of 90 — it independently confirms what the LDL has been saying rather than contradicting it, which is the main thing ApoB is for. Treated values on rosuvastatin 40 mg. LDL arc: 195 pre-statin → 85 → 71 → 57 → 54.",
    tone: "info",
  },
  egfr: {
    title: "Kidney function — confirmed normal, and improving",
    body: "Closed. Cystatin C 0.86 gave a true eGFR of 100 in August, against a creatinine-based 79 — a 21-point gap. Cystatin C is unaffected by muscle mass or creatine, confirming the creatinine sequence (97 → 77 → 79) tracked the start of creatine supplementation, not declining filtration. The Nov creatinine has since fallen to 1.09 with eGFR up to 84, moving in the right direction even on the confounded measure. Read the cystatin number; the creatinine one stays understated while creatine continues.",
    tone: "info",
  },
  igf1: {
    title: "Growth axis healthy despite the deficit",
    body: "IGF-1 185 ng/mL, Z-score +0.6 — above average for age, and measured after six months of a ~27 lb semaglutide deficit. That is strong evidence against under-fuelling or a catabolic state, which is the main risk of a cut this size. First time this has been measured.",
    tone: "info",
  },
  freeT: {
    title: "Aug→Nov is comparable; the 2025 values are not",
    body: "Free testosterone 51.9 pg/mL by equilibrium dialysis (Nov '26), against 50.2 in Aug — same method, so THAT comparison is valid and it reads as flat. The Feb and May 2025 values (10.8 and 6.99 ng/dL) were calculated rather than measured and are in different units, so they do not belong on the same trend line. Bioavailable T 115.8 was added this draw. In range, lower third, alongside a total T of 459.",
    tone: "info",
  },
  dheas: {
    title: "Resolved — back in range without restarting",
    body: "Full arc: 119.1 native (low, pre-supplement) → 460.3 on DHEA → 54 off it → 64 (Nov '26, in range). It recovered on its own, which is why the call was to recheck rather than restart. Now sitting just above his own native baseline.",
    tone: "info",
  },
  vitaminD: {
    title: "Seasonal decline confirmed — still no restart needed",
    body: "36.5 supplemented → 57 (Aug, summer peak) → 44 (Nov). The drop is the expected seasonal fall and it arrived on schedule, which confirms the August value was a peak rather than a new baseline. Still comfortably optimal at 44 with no supplement, so the planned Feb–Mar trough check is largely answered already.",
    tone: "info",
  },
  testosterone: {
    title: "Retested at maintenance — the deficit hypothesis held",
    body: "Full arc: 560 (Feb '25, native) → 377 (May '25, on DHEA) → 413 (Aug '26, mid −27 lb cut) → 459 (Nov '26, weight-stable). The retest came back 46 points higher once the deficit ended, which is what the suppression hypothesis predicted. Free T 51.9 by dialysis is flat against Aug's 50.2 — same method, so that comparison is real. Comfortably above the 400 line, so the varicocele conversation does not resurface. TRT remains off the table given the 2017 PE and Xarelto.",
    tone: "info",
  },
  insulin: {
    title: "Optimal — a long-standing gap now closed",
    body: "First-ever insulin measurement: 5.4 µIU/mL fasting, giving HOMA-IR 1.25 (concern starts at 2.0). Insulin-sensitive, and achieved while on rosuvastatin 40 mg, which nudges glucose upward. This downgrades the Jan '26 metabolic concern that rested on VAT 118 and glucose 97; pair it with the pending DXA for the full picture.",
    tone: "info",
  },
  omega3: {
    title: "Optimal without supplementation",
    body: "Omega-3 index 6.8% (optimal ≥5.5) measured six months AFTER stopping fish oil — diet alone is sustaining it, so no restart is needed. Arachidonic acid sits at the top of range and the AA/EPA ratio is 14.2, but with the index at 6.8 and hs-CRP <0.2 there is no inflammatory signal to act on. Linoleic acid 16.7 is lab-flagged low; that reflects a low-seed-oil diet and is benign, not a deficiency.",
    tone: "info",
  },
  hscrp: {
    title: "Fourth consecutive optimal value",
    body: "hs-CRP <0.2 mg/L again. Across 21 months: 0.9 → 0.1 → <0.2 → <0.2. Systemic inflammation is consistently absent.",
    tone: "info",
  },
  fastingStatus: {
    title: "Both 2025 BioLab draws were non-fasting",
    body: "Feb 14 and May 23 2025 were both collected RANDOM per the reports. The Feb TG 183 (high) and HDL 38 (low) flags are fasting-status artifacts, not real events — fasted TG has been 66–102 in every other draw from 2024 to 2026. Treat those two points as not comparable to fasted draws.",
    tone: "caution",
  },
  statinEra: {
    title: "A decade of high LDL before treatment",
    body: "Documented pre-statin: LDL 158 (2014), 157 (2017), 167 (2020), 181 (Dec 2023), 195 (May 2024) with total cholesterol peaking at 273. Rosuvastatin 40 mg started ~May 2024 and LDL fell to 85 within three months, reaching 57 by Aug 2026. That untreated decade is the argument for the CAC scan.",
    tone: "info",
  },
  ck: {
    title: "No myopathy signal",
    body: "CK came back 86 U/L (ref 26–366) on Aug 2026 — comfortably normal despite statin therapy plus heavy training. The concern is closed.",
    tone: "info",
  },
  ferritin: {
    title: "Xarelto bleed watch — clean",
    body: "Ferritin 153 (down from 178 but well within range), hemoglobin 14.3, platelets 184, and a normal reticulocyte count. No signal of silent GI blood loss on anticoagulation.",
    tone: "info",
  },
  ironSat: {
    title: "Resolved on diet alone",
    body: "19% → 41% between August and November, with iron climbing 59 → 133. No supplementation was used. The recheck-rather-than-treat call was the right one: ferritin 129 and a normal CBC confirm there was never a true deficiency to correct.",
    tone: "info",
  },
  cortisol: {
    title: "Read against the AM reference",
    body: "Cortisol 18.1 was a 07:15 draw, so the 7–9am range (4.0–22.0) applies — upper-normal, not high. Against the 4pm range it would look elevated, which is the wrong comparison.",
    tone: "info",
  },
};
