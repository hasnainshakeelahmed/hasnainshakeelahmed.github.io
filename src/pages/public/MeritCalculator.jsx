import { useMemo, useState } from 'react'
import { Calculator, Copy, Check, Share2, ExternalLink, Info, Target, Scale } from 'lucide-react'
import Seo from '../../components/Seo'
import { MERIT_FORMULAS, STIPENDIUM, aggregateFor, requiredTestPct } from '../../data/meritFormulas'

const fmt = (n) => (n == null || Number.isNaN(n) ? '—' : n.toFixed(2))

function MarksInput({ label, urdu, obtained, total, onObtained, onTotal, note }) {
  const pct = obtained !== '' && total > 0 ? (Number(obtained) / Number(total)) * 100 : null
  return (
    <div>
      <label className="label">
        {label} {urdu && <span className="text-slate-400">· {urdu}</span>}
        {pct != null && !Number.isNaN(pct) && (
          <span className="ml-2 rounded-full bg-brand-navySoft px-2 py-0.5 text-xs font-semibold text-brand-navy">
            {fmt(pct)}%
          </span>
        )}
      </label>
      <div className="flex items-center gap-2">
        <input
          className="input"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="Obtained"
          value={obtained}
          onChange={(e) => onObtained(e.target.value)}
          aria-label={`${label} obtained marks`}
        />
        <span className="text-slate-400">/</span>
        <input
          className="input"
          type="number"
          inputMode="decimal"
          min="1"
          placeholder="Total"
          value={total}
          onChange={(e) => onTotal(e.target.value)}
          aria-label={`${label} total marks`}
        />
      </div>
      {note && <p className="mt-1 text-xs text-slate-500">{note}</p>}
    </div>
  )
}

export default function MeritCalculator() {
  const [formulaId, setFormulaId] = useState('nust')
  const [compareId, setCompareId] = useState('')
  const [marks, setMarks] = useState({
    matric: { obtained: '', total: 1100 },
    fsc: { obtained: '', total: 1100 },
    test: { obtained: '', total: 200 },
  })
  const [target, setTarget] = useState('80')
  const [copied, setCopied] = useState(false)
  const [stip, setStip] = useState({ academics: '', testScore: '' })

  const formula = MERIT_FORMULAS.find((f) => f.id === formulaId)
  const compare = MERIT_FORMULAS.find((f) => f.id === compareId)

  const setMark = (key, field, value) =>
    setMarks((m) => ({ ...m, [key]: { ...m[key], [field]: value } }))

  const selectFormula = (id) => {
    setFormulaId(id)
    const f = MERIT_FORMULAS.find((x) => x.id === id)
    if (f) {
      const test = f.components.find((c) => c.key === 'test')
      if (test) setMark('test', 'total', test.defaultTotal)
    }
  }

  const pct = useMemo(() => {
    const p = {}
    for (const key of ['matric', 'fsc', 'test']) {
      const { obtained, total } = marks[key]
      p[key] = obtained !== '' && Number(total) > 0 ? (Number(obtained) / Number(total)) * 100 : null
    }
    return p
  }, [marks])

  const result = formula ? aggregateFor(formula, pct) : null
  const compareResult = compare ? aggregateFor(compare, pct) : null
  const neededPct =
    formula && target !== '' ? requiredTestPct(formula, pct, Number(target)) : null
  const testComp = formula?.components.find((c) => c.key === 'test')
  const neededMarks =
    neededPct != null && testComp ? (neededPct / 100) * Number(marks.test.total || testComp.defaultTotal) : null

  const shareText = result
    ? `My ${formula.university} aggregate is ${fmt(result.total)}% (${formula.components
        .map((c) => `${c.label} ${c.weight}%`)
        .join(', ')}). Calculated free on Career Radar — official formula, last verified ${formula.verifiedOn}.`
    : ''

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="container-x py-10">
      <Seo
        title="Merit / Aggregate Calculator — NUST, FAST, COMSATS, GIKI | Career Radar"
        description="Free merit aggregate calculator with official university formulas only: NUST, FAST-NUCES, COMSATS and GIKI, plus reverse mode (target aggregate → required test score) and the honest Stipendium Hungaricum position. No login."
        keywords="merit calculator, aggregate calculator, nust aggregate, fast aggregate, comsats aggregate, giki aggregate, stipendium hungaricum aggregate"
      />
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-brand-gold">
          <Calculator size={22} />
        </span>
        <div>
          <h1 className="font-display text-3xl font-extrabold text-brand-navy">
            Merit / Aggregate Calculator
          </h1>
          <p className="text-sm text-slate-500">
            Official formulas only · ہر فارمولا سرکاری ماخذ سے · No login, free forever
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Calculator */}
        <section className="card p-5 sm:p-6">
          <label className="label">University & programme · یونیورسٹی منتخب کریں</label>
          <select className="select" value={formulaId} onChange={(e) => selectFormula(e.target.value)}>
            {MERIT_FORMULAS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.university} — {f.programme}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500">{formula.city}</p>

          <div className="mt-5 space-y-4">
            {formula.components.map((c) => (
              <MarksInput
                key={c.key}
                label={`${c.label} (${c.weight}%)`}
                urdu={c.urdu}
                obtained={marks[c.key].obtained}
                total={marks[c.key].total}
                onObtained={(v) => setMark(c.key, 'obtained', v)}
                onTotal={(v) => setMark(c.key, 'total', v)}
                note={c.note}
              />
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-brand-navy p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              Your aggregate · آپ کا ایگریگیٹ
            </p>
            <p className="mt-1 font-display text-4xl font-extrabold">
              {result ? `${fmt(result.total)}%` : '—'}
            </p>
            {result ? (
              <ul className="mt-3 space-y-1 text-sm text-white/85">
                {result.parts.map((p) => (
                  <li key={p.key} className="flex justify-between gap-3">
                    <span>
                      {p.label} · {fmt(p.pct)}% × {p.weight}%
                    </span>
                    <span className="font-semibold">{fmt(p.points)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-white/70">Enter your marks above — the result updates instantly.</p>
            )}
          </div>

          {result && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn-outline" onClick={copyResult}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy result'}
              </button>
              <a
                className="btn-gold"
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
              >
                <Share2 size={16} /> Share on WhatsApp
              </a>
            </div>
          )}

          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            {formula.eligibility}
            <br />
            Source:{' '}
            <a className="font-semibold text-brand-navy underline" href={formula.sourceUrl} target="_blank" rel="noreferrer">
              {formula.sourceName} <ExternalLink size={11} className="inline" />
            </a>{' '}
            · Last verified {formula.verifiedOn}
          </p>
        </section>

        <div className="space-y-6">
          {/* Reverse mode */}
          <section className="card p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-brand-navy">
              <Target size={18} className="text-brand-goldDark" /> Reverse mode — what test score do I need?
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              الٹا حساب: مطلوبہ ایگریگیٹ لکھیں، درکار ٹیسٹ اسکور معلوم کریں۔ Uses your Matric/FSc marks from the calculator.
            </p>
            <label className="label mt-4">Target aggregate % · مطلوبہ ایگریگیٹ</label>
            <input
              className="input"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            />
            <div className="mt-4 rounded-xl bg-brand-navySoft p-4 text-sm text-brand-navy">
              {neededPct == null ? (
                'Enter your Matric/FSc marks first (test marks not needed here).'
              ) : neededPct <= 0 ? (
                <>Your academic marks already reach {target}% at {formula.university} — any test score keeps you there. Still sit the test; eligibility rules apply.</>
              ) : neededPct > 100 ? (
                <>
                  {target}% is not reachable at {formula.university} with these academic marks — it would need a test
                  score of {fmt(neededPct)}%. Lower the target or improve the academic side.
                </>
              ) : (
                <>
                  You need <strong>{fmt(neededPct)}%</strong> in the {testComp.label.toLowerCase()}
                  {neededMarks != null && (
                    <>
                      {' '}— about <strong>{Math.ceil(neededMarks)} / {marks.test.total}</strong> marks
                    </>
                  )}{' '}
                  to reach {target}% aggregate at {formula.university}.
                </>
              )}
            </div>
          </section>

          {/* Compare */}
          <section className="card p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-brand-navy">
              <Scale size={18} className="text-brand-goldDark" /> Compare two universities
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Same marks, different formulas — see where your profile is strongest. موازنہ کریں۔
            </p>
            <label className="label mt-4">Compare with</label>
            <select className="select" value={compareId} onChange={(e) => setCompareId(e.target.value)}>
              <option value="">Select a second university…</option>
              {MERIT_FORMULAS.filter((f) => f.id !== formulaId).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.university} — {f.programme}
                </option>
              ))}
            </select>
            {compare && (
              <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl bg-brand-navySoft p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{formula.university}</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-brand-navy">
                    {result ? `${fmt(result.total)}%` : '—'}
                  </p>
                </div>
                <div className="rounded-xl bg-brand-navySoft p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{compare.university}</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-brand-navy">
                    {compareResult ? `${fmt(compareResult.total)}%` : '—'}
                  </p>
                </div>
              </div>
            )}
            {compare && !compareResult && (
              <p className="mt-2 text-xs text-slate-500">
                Fill in every mark the second formula needs (some need Matric, some FSc) to see both aggregates.
              </p>
            )}
          </section>
        </div>
      </div>

      {/* Stipendium — honest caveat, no invented formula */}
      <section className="card mt-6 border-brand-goldDark/40 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-brand-navy">
          <Info size={18} className="text-brand-goldDark" /> {STIPENDIUM.university} — read this before calculating
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{STIPENDIUM.caveat}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Your academic % (FSc / CGPA converted) · تعلیمی فیصد</label>
            <input
              className="input"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              placeholder="e.g. 73.5"
              value={stip.academics}
              onChange={(e) => setStip((s) => ({ ...s, academics: e.target.value }))}
            />
          </div>
          <div>
            <label className="label">Your USAT / HAT score % · ٹیسٹ اسکور</label>
            <input
              className="input"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              placeholder="e.g. 80"
              value={stip.testScore}
              onChange={(e) => setStip((s) => ({ ...s, testScore: e.target.value }))}
            />
          </div>
        </div>
        {(stip.academics !== '' || stip.testScore !== '') && (
          <div className="mt-4 rounded-xl bg-brand-navySoft p-4 text-sm text-brand-navy">
            {stip.testScore !== '' && Number(stip.testScore) < 50 ? (
              <>⚠️ A USAT/HAT score below 50% means you are <strong>not considered</strong>, whatever your academics. Retake the test if a sitting is available.</>
            ) : (
              <>
                Your profile: academics <strong>{stip.academics || '—'}%</strong>, test{' '}
                <strong>{stip.testScore || '—'}%</strong>. There is no official combined aggregate to show you — HEC
                weighs academics, test score, quota and the Hungarian entrance result together. A higher test score is
                the part you control most: every extra test mark strengthens your file.
              </>
            )}
          </div>
        )}
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {STIPENDIUM.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500">
          Source:{' '}
          <a className="font-semibold text-brand-navy underline" href={STIPENDIUM.sourceUrl} target="_blank" rel="noreferrer">
            {STIPENDIUM.sourceName} <ExternalLink size={11} className="inline" />
          </a>{' '}
          · Last verified {STIPENDIUM.verifiedOn}
        </p>
      </section>

      <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
        This calculator applies each university's published formula to your marks. It does not predict closing
        merits — those change every year with applicants and seats, and only the university's merit list is final.
        Formulas can change; always confirm on the official page linked above before applying.
      </p>
    </div>
  )
}
