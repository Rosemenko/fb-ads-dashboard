import type { CampaignGroup } from '../types'
import { fmt$$, fmtROAS } from '../metrics'

interface Props {
  campaigns: CampaignGroup[]
  targetROAS: number
}

export default function CampaignBreakdown({ campaigns, targetROAS }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="font-semibold text-slate-800">Campaign Breakdown</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
              <th className="px-4 py-3">Campaign</th>
              <th className="px-4 py-3 text-right">Spend</th>
              <th className="px-4 py-3 text-right">Revenue</th>
              <th className="px-4 py-3 text-right">Purchases</th>
              <th className="px-4 py-3 text-right">CAC</th>
              <th className="px-4 py-3 text-right">ROAS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {campaigns.map((c, i) => {
              const roasCls = c.roas === null ? '' : c.roas >= targetROAS ? 'text-green-700 font-semibold' : c.roas < 1 ? 'text-red-600 font-semibold' : ''
              return (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-800 max-w-[220px] truncate">{c.campaign}</td>
                  <td className="px-4 py-3 text-right text-slate-700">{fmt$$(c.spend)}</td>
                  <td className="px-4 py-3 text-right text-slate-700">{fmt$$(c.revenue)}</td>
                  <td className="px-4 py-3 text-right text-slate-700">{c.purchases}</td>
                  <td className="px-4 py-3 text-right text-slate-700">{fmt$$(c.cac)}</td>
                  <td className={`px-4 py-3 text-right ${roasCls}`}>{fmtROAS(c.roas)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
