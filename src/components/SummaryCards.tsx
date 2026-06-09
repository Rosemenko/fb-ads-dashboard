import type { Summary } from '../types'
import { fmt$$, fmtROAS, fmtPct, fmtNum } from '../metrics'

interface Props {
  summary: Summary
}

function Card({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  )
}

export default function SummaryCards({ summary }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
      <Card label="Total Spend" value={fmt$$(summary.totalSpend)} />
      <Card label="Total Revenue" value={fmt$$(summary.totalRevenue)} />
      <Card label="Blended ROAS" value={fmtROAS(summary.blendedROAS)} />
      <Card label="Purchases" value={fmtNum(summary.totalPurchases)} />
      <Card label="Blended CAC" value={fmt$$(summary.blendedCAC)} sub="cost per purchase" />
      <Card label="Blended CTR" value={fmtPct(summary.blendedCTR)} sub="link click-through" />
      <Card label="Avg Order Value" value={fmt$$(summary.aov)} />
    </div>
  )
}
