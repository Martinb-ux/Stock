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
  weekLow52?: number
  weekHigh52?: number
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

export interface CryptoAsset {
  symbol: string
  name: string
  price: number
  changePercent: number
  marketCap: string
  volume: string
  supply: string
}

export interface ETF {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  aum: string
}

export interface EconomicEvent {
  date: string
  time: string
  event: string
  impact: "high" | "medium" | "low"
  forecast: string
  previous: string
}

export interface SectorData {
  name: string
  change: number
}
