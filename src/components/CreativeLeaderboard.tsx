import type { AdRow } from '../types'
import { fmt$$, fmtROAS, fmtNum } from '../metrics'

interface Props {
  ads: AdRow[]
  targetROAS: number
}

function badge(roas: number | null, target: number) {
  if (roas === null) return <span className="text-slate-400 text-xs">no data</span>
  if (roas >= target) return <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Winner ✓</span>
  if (roas < 1) return <span className="text-xs font-semibold text-red-700 bg-red-100 px-2 py-0.5 rounded-full">Loser ✗</span>
  return <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">Watch</span>
}

function roasCell(roas: number | null, target: number) {
  if (roas === null) return <span className="text-slate-400">—</span>
  const cls = roas >= target ? 'text-green-700 font-semibold' : roas < 1 ? 'text-red-600 font-semibold' : 'text-slate-700'
  return <span className={cls}>{fmtROAS(roas)}</span>
}

export default function CreativeLeaderboard({ ads, targetROAS }: Props) {
  const sorted = [...ads].sort((a, b) => (b.roas ?? -1) - (a.roas ?? -1))

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="font-semibold text-slate-800">Creative Leaderboard</h2>
        <p className="text-xs text-slate-500 mt-0.5">Sorted by ROAS — target: {targetROAS.toFixed(1)}x</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
              <th className="px-4 py-3">Ad</th>
              <th className="px-4 py-3">Campaign</th>
              <th className="px-4 py-3 text-right">Spend</th>
              <th className="px-4 py-3 text-right">Purchases</th>
              <th className="px-4 py-3 text-right">CAC</th>
              <th className="px-4 py-3 text-right">ROAS</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((ad, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 max-w-[200px]">
                  <p className="font-medium text-slate-800 truncate">{ad.adName || '—'}</p>
                  <p className="text-xs text-slate-400 truncate">{ad.adSet}</p>
                </td>
                <td className="px-4 py-3 text-slate-600 max-w-[150px] truncate">{ad.campaign}</td>
                <td className="px-4 py-3 text-right text-slate-700">{fmt$$(ad.spend)}</td>
                <td className="px-4 py-3 text-right text-slate-700">{fmtNum(ad.purchases)}</td>
                <td className="px-4 py-3 text-right">
                  {ad.purchases > 0 ? fmt$$(ad.spend / ad.purchases) : <span className="text-slate-400">—</span>}
                </td>
                <td className="px-4 py-3 text-right">{roasCell(ad.roas, targetROAS)}</td>
                <td className="px-4 py-3">{badge(ad.roas, targetROAS)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
