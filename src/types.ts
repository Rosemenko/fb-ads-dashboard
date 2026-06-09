export interface AdRow {
  campaign: string
  adSet: string
  adName: string
  spend: number
  impressions: number
  reach: number
  linkClicks: number
  ctr: number
  purchases: number
  costPerPurchase: number | null
  revenue: number
  roas: number | null
}

export interface Summary {
  totalSpend: number
  totalRevenue: number
  totalPurchases: number
  totalImpressions: number
  totalClicks: number
  blendedROAS: number | null
  blendedCAC: number | null
  blendedCTR: number | null
  aov: number | null
}

export interface CampaignGroup {
  campaign: string
  spend: number
  revenue: number
  purchases: number
  roas: number | null
  cac: number | null
}
