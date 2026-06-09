import type { AdRow, Summary, CampaignGroup } from './types'

export function computeSummary(ads: AdRow[]): Summary {
  const totalSpend = ads.reduce((s, a) => s + a.spend, 0)
  const totalRevenue = ads.reduce((s, a) => s + a.revenue, 0)
  const totalPurchases = ads.reduce((s, a) => s + a.purchases, 0)
  const totalImpressions = ads.reduce((s, a) => s + a.impressions, 0)
  const totalClicks = ads.reduce((s, a) => s + a.linkClicks, 0)

  return {
    totalSpend,
    totalRevenue,
    totalPurchases,
    totalImpressions,
    totalClicks,
    blendedROAS: totalSpend > 0 ? totalRevenue / totalSpend : null,
    blendedCAC: totalPurchases > 0 ? totalSpend / totalPurchases : null,
    blendedCTR: totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : null,
    aov: totalPurchases > 0 ? totalRevenue / totalPurchases : null,
  }
}

export function computeCampaigns(ads: AdRow[]): CampaignGroup[] {
  const map = new Map<string, { spend: number; revenue: number; purchases: number }>()
  for (const a of ads) {
    const key = a.campaign || '(Unknown)'
    const cur = map.get(key) ?? { spend: 0, revenue: 0, purchases: 0 }
    map.set(key, {
      spend: cur.spend + a.spend,
      revenue: cur.revenue + a.revenue,
      purchases: cur.purchases + a.purchases,
    })
  }
  return Array.from(map.entries())
    .map(([campaign, g]) => ({
      campaign,
      spend: g.spend,
      revenue: g.revenue,
      purchases: g.purchases,
      roas: g.spend > 0 ? g.revenue / g.spend : null,
      cac: g.purchases > 0 ? g.spend / g.purchases : null,
    }))
    .sort((a, b) => (b.roas ?? 0) - (a.roas ?? 0))
}

export function fmt$$(n: number | null): string {
  if (n === null) return '—'
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function fmtROAS(n: number | null): string {
  if (n === null) return '—'
  return n.toFixed(2) + 'x'
}

export function fmtPct(n: number | null): string {
  if (n === null) return '—'
  return n.toFixed(2) + '%'
}

export function fmtNum(n: number): string {
  return n.toLocaleString('en-US')
}
