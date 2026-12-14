// Merit / aggregate formulas — OFFICIAL sources only.
// Every entry was verified on the university's / HEC's own page on the date shown.
// Do not add a formula here without an official source URL + verification date.
// Closing merits are NEVER predicted by this tool.

export const VERIFIED_ON = '14 Dec 2026'

export const MERIT_FORMULAS = [
  {
    id: 'nust',
    university: 'NUST',
    programme: 'Undergraduate (NET basis) — all programmes',
    city: 'Islamabad',
    components: [
      { key: 'test', label: 'NET score', urdu: 'نیٹ اسکور', weight: 75, defaultTotal: 200, note: 'Best NET score is used. NET has 200 MCQs.' },
      { key: 'fsc', label: 'FSc / HSSC (Part-I or complete)', urdu: 'ایف ایس سی', weight: 15, defaultTotal: 1100 },
      { key: 'matric', label: 'Matric / SSC', urdu: 'میٹرک', weight: 10, defaultTotal: 1100 },
    ],
    eligibility: 'Minimum 60% each in SSC and HSSC (or IBCC equivalence).',
    sourceName: 'NUST — Merit Generation Criteria (NET basis)',
    sourceUrl: 'https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'fast-computing-business',
    university: 'FAST-NUCES',
    programme: 'BS Computing & Business (CS, SE, AI, Data Science, Cyber Security, BBA, A&F, Business Analytics, FinTech)',
    city: 'Islamabad · Lahore · Karachi · Peshawar · Chiniot-Faisalabad · Multan',
    components: [
      { key: 'test', label: 'Admission test score', urdu: 'داخلہ ٹیسٹ', weight: 50, defaultTotal: 100, note: 'FAST-NUCES test, SAT or NTS NAT — enter your score % if total differs.' },
      { key: 'fsc', label: 'FSc / HSSC', urdu: 'ایف ایس سی', weight: 40, defaultTotal: 1100, note: 'Part-I + II, or Part-I alone if Part-II result is not out.' },
      { key: 'matric', label: 'Matric / SSC', urdu: 'میٹرک', weight: 10, defaultTotal: 1100 },
    ],
    eligibility: 'Minimum 60% in SSC and 50% in HSSC (Mathematics required for Computing).',
    sourceName: 'FAST-NUCES — Eligibility Criteria (updated 10 Aug 2026)',
    sourceUrl: 'http://nu.edu.pk/Admissions/EligibilityCriteria',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'fast-engineering',
    university: 'FAST-NUCES',
    programme: 'BS Engineering (Civil, Electrical, Computer)',
    city: 'Islamabad · Lahore · Karachi · Peshawar · Chiniot-Faisalabad · Multan',
    components: [
      { key: 'test', label: 'Admission test score', urdu: 'داخلہ ٹیسٹ', weight: 33, defaultTotal: 100, note: 'FAST-NUCES test, SAT or NTS NAT-IE — enter your score % if total differs.' },
      { key: 'fsc', label: 'FSc / HSSC', urdu: 'ایف ایس سی', weight: 50, defaultTotal: 1100, note: 'Part-I + II, or Part-I alone if Part-II result is not out.' },
      { key: 'matric', label: 'Matric / SSC', urdu: 'میٹرک', weight: 17, defaultTotal: 1100 },
    ],
    eligibility: 'Minimum 60% in SSC and 60% in HSSC (Pre-Engineering or ICS).',
    sourceName: 'FAST-NUCES — Eligibility Criteria (updated 10 Aug 2026)',
    sourceUrl: 'http://nu.edu.pk/Admissions/EligibilityCriteria',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'comsats',
    university: 'COMSATS University Islamabad',
    programme: 'Undergraduate — all programmes except Architecture & Design',
    city: 'Islamabad · Lahore · Abbottabad · Wah · Attock · Sahiwal · Vehari',
    components: [
      { key: 'test', label: 'Entry test / NTS NAT score', urdu: 'انٹری ٹیسٹ', weight: 50, defaultTotal: 100 },
      { key: 'fsc', label: 'Intermediate / HSSC', urdu: 'انٹرمیڈیٹ', weight: 40, defaultTotal: 1100, note: 'Part-I percentage is used if Part-II result is awaited.' },
      { key: 'matric', label: 'Matric / SSC', urdu: 'میٹرک', weight: 10, defaultTotal: 1100 },
    ],
    eligibility: 'Official two-step form: PAS = 20% Matric + 80% HSSC; Merit = 50% PAS + 50% test — which unpacks to 10 / 40 / 50 above.',
    sourceName: 'COMSATS — Admission Merit Calculation Formula notification (7 Dec 2020, effective Spring 2021)',
    sourceUrl: 'http://ww2.comsats.edu.pk/qec/downloads/Notification%202323%20CUI%20UG%20Admission%20Merit%20Criteria.pdf',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'giki',
    university: 'GIKI',
    programme: 'Undergraduate — all Bachelor programmes',
    city: 'Topi, Khyber Pakhtunkhwa',
    components: [
      { key: 'test', label: 'Admission test score', urdu: 'داخلہ ٹیسٹ', weight: 85, defaultTotal: 100, note: 'Enter your test percentage (GIKI does not publish a total).' },
      { key: 'matric', label: 'Matric / SSC (or O-Level equivalence)', urdu: 'میٹرک', weight: 15, defaultTotal: 1100 },
    ],
    eligibility: 'FSc marks do not add to merit at GIKI — they only decide eligibility. Merit = 85% test + 15% SSC.',
    sourceName: 'GIKI — Eligibility and Assessment Criteria (Comparative Assessment Criteria)',
    sourceUrl: 'https://giki.edu.pk/admissions/admissions-undergraduates/eligibility-criteria/',
    verifiedOn: VERIFIED_ON,
  },
]

// Stipendium Hungaricum via HEC: HEC publishes NO official aggregate formula.
// This entry deliberately has no weights — the page shows the components and the caveat.
export const STIPENDIUM = {
  id: 'stipendium-hungaricum',
  university: 'Stipendium Hungaricum (via HEC)',
  programme: 'Hungary scholarship — Bachelor, One-Tier Master, Master, PhD',
  caveat:
    'HEC does not publish an official aggregate formula for Stipendium Hungaricum. Anyone showing you a fixed "50% academics + 50% test" rule is guessing — it is not an HEC rule. Selection considers your academic record, your USAT/HAT score (minimum 50% to be considered), provincial/regional quota, and the Hungarian university entrance test/interview.',
  facts: [
    'USAT (Bachelor) / HAT (Master & PhD): minimum 50% score, otherwise not considered.',
    'No official minimum FSc % / CGPA is published by HEC or Tempus for this scholarship.',
    'Apply on BOTH portals: apply.stipendiumhungaricum.hu and the HEC portal. One portal only = rejection.',
    'Tempus deadline 15 Jan 2027, 6:00 PM PKT. Last round the HEC portal closed earlier (4:00 PM PKT) — confirm in the HEC call.',
  ],
  sourceName: 'HEC Pakistan / Tempus Public Foundation official pages + apply.stipendiumhungaricum.hu (checked 13 Dec 2026)',
  sourceUrl: 'https://apply.stipendiumhungaricum.hu/',
  verifiedOn: '13 Dec 2026',
}

export function aggregateFor(formula, pct) {
  // pct: { matric: number|null, fsc: number|null, test: number|null } percentages 0-100
  let total = 0
  const parts = []
  for (const c of formula.components) {
    const p = pct[c.key]
    if (p == null || Number.isNaN(p)) return null
    const points = (p * c.weight) / 100
    parts.push({ ...c, pct: p, points })
    total += points
  }
  return { total, parts }
}

export function requiredTestPct(formula, pct, target) {
  // Reverse mode: given matric/fsc percentages and a target aggregate,
  // return the test percentage needed (may be <0 = already reached, >100 = impossible).
  const test = formula.components.find((c) => c.key === 'test')
  if (!test) return null
  let others = 0
  for (const c of formula.components) {
    if (c.key === 'test') continue
    const p = pct[c.key]
    if (p == null || Number.isNaN(p)) return null
    others += (p * c.weight) / 100
  }
  return ((target - others) * 100) / test.weight
}
