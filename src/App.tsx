import { useState } from 'react'
import type { AdRow } from './types'
import { parseExcel } from './parseExcel'
import { computeSummary, computeCampaigns } from './metrics'
import UploadZone from './components/UploadZone'
import SummaryCards from './components/SummaryCards'
import CreativeLeaderboard from './components/CreativeLeaderboard'
import CampaignBreakdown from './components/CampaignBreakdown'
import LTVPanel from './components/LTVPanel'

export default function App() {
  const [ads, setAds] = useState<AdRow[] | null>(null)
  const [fileName, setFileName] = useState('')
  const [targetROAS, setTargetROAS] = useState(2.0)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleFile(file: File) {
    setLoading(true)
    setError(null)
    try {
      const rows = await parseExcel(file)
      setAds(rows)
      setFileName(file.name)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse file')
    } finally {
      setLoading(false)
    }
  }

  const summary = ads ? computeSummary(ads) : null
  const campaigns = ads ? computeCampaigns(ads) : null

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900">FB Ads Dashboard</h1>
          <p className="text-xs text-slate-500">Meta Ads creative performance analyzer</p>
        </div>
        {ads && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-slate-600">Target ROAS</label>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={targetROAS}
                onChange={e => setTargetROAS(Number(e.target.value))}
                className="w-20 border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={() => { setAds(null); setFileName('') }}
              className="text-xs text-slate-500 hover:text-slate-700 underline"
            >
              Load new file
            </button>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {!ads && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Creative Strategist Dashboard</h2>
              <p className="text-slate-500 mt-1">Upload any Meta Ads Manager export to see your blended metrics, winners, and losers.</p>
            </div>
            <UploadZone onFile={handleFile} />
            {loading && (
              <p className="text-center text-slate-500 text-sm animate-pulse">Parsing your data…</p>
            )}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm text-center">
                {error}
              </div>
            )}
          </>
        )}

        {ads && summary && campaigns && (
          <>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700">{fileName}</span>
              <span className="text-xs text-slate-400 bg-slate-200 rounded-full px-2 py-0.5">{ads.length} ads</span>
            </div>

            <SummaryCards summary={summary} />
            <CreativeLeaderboard ads={ads} targetROAS={targetROAS} />
            <CampaignBreakdown campaigns={campaigns} targetROAS={targetROAS} />
            <LTVPanel aov={summary.aov} cac={summary.blendedCAC} />
          </>
        )}
      </main>
    </div>
  )
}
