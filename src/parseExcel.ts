import * as XLSX from 'xlsx'
import type { AdRow } from './types'

function num(val: unknown): number {
  const n = Number(val)
  return isFinite(n) ? n : 0
}

function nullableNum(val: unknown): number | null {
  const n = Number(val)
  return isFinite(n) && n > 0 ? n : null
}

// Fuzzy column name matcher
function findCol(headers: string[], patterns: string[]): string | undefined {
  const lower = headers.map(h => h.toLowerCase())
  for (const pat of patterns) {
    const idx = lower.findIndex(h => h.includes(pat.toLowerCase()))
    if (idx !== -1) return headers[idx]
  }
  return undefined
}

export function parseExcel(file: File): Promise<AdRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer)
        const wb = XLSX.read(data, { type: 'array' })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const rows: Record<string, unknown>[] = XLSX.utils.sheet_to_json(ws, { defval: '' })

        if (rows.length === 0) {
          reject(new Error('No data rows found in file'))
          return
        }

        const headers = Object.keys(rows[0])

        const COL = {
          campaign: findCol(headers, ['campaign name', 'campaign']),
          adSet: findCol(headers, ['ad set name', 'ad set', 'adset']),
          adName: findCol(headers, ['ad name', 'ad']),
          spend: findCol(headers, ['amount spent', 'spend']),
          impressions: findCol(headers, ['impressions']),
          reach: findCol(headers, ['reach']),
          linkClicks: findCol(headers, ['link clicks']),
          ctr: findCol(headers, ['ctr (link click', 'link click-through', 'ctr']),
          purchases: findCol(headers, ['purchases']),
          costPerPurchase: findCol(headers, ['cost per purchase']),
          revenue: findCol(headers, ['purchases conversion value', 'conversion value', 'revenue']),
          roas: findCol(headers, ['purchase roas', 'roas']),
        }

        const ads: AdRow[] = rows.map(r => ({
          campaign: String(r[COL.campaign ?? ''] ?? ''),
          adSet: String(r[COL.adSet ?? ''] ?? ''),
          adName: String(r[COL.adName ?? ''] ?? ''),
          spend: num(r[COL.spend ?? '']),
          impressions: num(r[COL.impressions ?? '']),
          reach: num(r[COL.reach ?? '']),
          linkClicks: num(r[COL.linkClicks ?? '']),
          ctr: num(r[COL.ctr ?? '']),
          purchases: num(r[COL.purchases ?? '']),
          costPerPurchase: nullableNum(r[COL.costPerPurchase ?? '']),
          revenue: num(r[COL.revenue ?? '']),
          roas: nullableNum(r[COL.roas ?? '']),
        }))

        resolve(ads)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsArrayBuffer(file)
  })
}
