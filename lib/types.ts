export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume?: string
}

export interface StockDetail extends Stock {
  open: number
  high: number
  low: number
  marketCap: string
  peRatio: string
  dividend: string
  sector: string
  employees: string
  description: string
}

export interface WatchlistStock extends Stock {
  marketCap: string
}

export interface NewsArticle {
  id: string
  ticker: string
  headline: string
  source: string
  summary: string
  timeAgo: string
  url: string
}

export interface MarketIndex {
  label: string
  value: string
  change: string
  positive: boolean
}

export interface PriceAlert {
  id: string
  symbol: string
  name: string
  targetPrice: number
  condition: "above" | "below"
  createdAt: string
}
