import { useState } from 'react'

interface Props {
  aov: number | null
}

export default function LTVPanel({ aov, cac }: Props & { cac: number | null }) {
  const [margin, setMargin] = useState(40)
  const [repeatPerYear, setRepeatPerYear] = useState(2)
  const [lifespanYears, setLifespanYears] = useState(2)

  const ltv = aov !== null
    ? aov * (margin / 100) * repeatPerYear * lifespanYears
    : null

  const ltvCacRatio = ltv !== null && cac !== null && cac > 0
    ? ltv / cac
    : null

  const verdict =
    ltvCacRatio === null ? null :
    ltvCacRatio >= 3 ? { label: 'Healthy ✓', cls: 'text-green-700 bg-green-100' } :
    ltvCacRatio >= 1.5 ? { label: 'Marginal ⚠', cls: 'text-amber-700 bg-amber-100' } :
    { label: 'Unprofitable ✗', cls: 'text-red-700 bg-red-100' }

  function inputCls() {
    return 'w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <h2 className="font-semibold text-slate-800 mb-1">LTV Calculator</h2>
      <p className="text-xs text-slate-500 mb-4">Facebook doesn't export margin or repeat rate — enter them below.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <label className="block">
          <span className="text-xs font-medium text-slate-600 mb-1 block">Gross Margin %</span>
          <input
            type="number" min={0} max={100}
            value={margin}
            onChange={e => setMargin(Number(e.target.value))}
            className={inputCls()}
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-slate-600 mb-1 block">Repeat Purchases / Year</span>
          <input
            type="number" min={1}
            value={repeatPerYear}
            onChange={e => setRepeatPerYear(Number(e.target.value))}
            className={inputCls()}
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-slate-600 mb-1 block">Customer Lifespan (years)</span>
          <input
            type="number" min={1}
            value={lifespanYears}
            onChange={e => setLifespanYears(Number(e.target.value))}
            className={inputCls()}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide">AOV (from data)</p>
          <p className="text-xl font-bold text-slate-800 mt-1">
            {aov !== null ? '$' + aov.toFixed(2) : '—'}
          </p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide">LTV</p>
          <p className="text-xl font-bold text-slate-800 mt-1">
            {ltv !== null ? '$' + ltv.toFixed(2) : '—'}
          </p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide">Blended CAC</p>
          <p className="text-xl font-bold text-slate-800 mt-1">
            {cac !== null ? '$' + cac.toFixed(2) : '—'}
          </p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide">LTV : CAC</p>
          <p className="text-xl font-bold text-slate-800 mt-1">
            {ltvCacRatio !== null ? ltvCacRatio.toFixed(1) + 'x' : '—'}
          </p>
          {verdict && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${verdict.cls}`}>
              {verdict.label}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
