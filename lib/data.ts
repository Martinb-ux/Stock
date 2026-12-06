import type { Stock, StockDetail, WatchlistStock, NewsArticle, MarketIndex } from "@/lib/types"

export const ALL_STOCKS: Stock[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, volume: "54.2M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, volume: "212.8M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, volume: "88.1M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, volume: "19.6M" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, change: -0.89, changePercent: -0.46, volume: "31.4M" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, change: 3.02, changePercent: 1.77, volume: "22.7M" },
  { symbol: "META", name: "Meta Platforms, Inc.", price: 511.84, change: 7.23, changePercent: 1.43, volume: "15.3M" },
  { symbol: "NFLX", name: "Netflix, Inc.", price: 648.12, change: -4.11, changePercent: -0.63, volume: "4.1M" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 155.62, change: 2.88, changePercent: 1.89, volume: "43.7M" },
  { symbol: "INTC", name: "Intel Corporation", price: 31.14, change: -0.42, changePercent: -1.33, volume: "37.9M" },
  { symbol: "CRM", name: "Salesforce, Inc.", price: 272.33, change: 1.55, changePercent: 0.57, volume: "5.2M" },
  { symbol: "UBER", name: "Uber Technologies, Inc.", price: 71.48, change: 0.93, changePercent: 1.32, volume: "11.8M" },
]

export const TRENDING_STOCKS: Stock[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, volume: "54.2M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, volume: "212.8M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, volume: "88.1M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, volume: "19.6M" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, change: -0.89, changePercent: -0.46, volume: "31.4M" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, change: 3.02, changePercent: 1.77, volume: "22.7M" },
]

export const MARKET_INDICES: MarketIndex[] = [
  { label: "S&P 500", value: "5,308.13", change: "+0.87%", positive: true },
  { label: "NASDAQ", value: "16,742.39", change: "+1.03%", positive: true },
  { label: "DOW JONES", value: "39,069.11", change: "-0.12%", positive: false },
]

export const TOP_GAINERS: Stock[] = [
  { symbol: "META", name: "Meta Platforms", price: 511.84, change: 20.65, changePercent: 4.21, volume: "15.3M" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 155.62, change: 4.84, changePercent: 3.15, volume: "43.7M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, volume: "88.1M" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, change: 3.02, changePercent: 1.77, volume: "22.7M" },
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, volume: "54.2M" },
]

export const TOP_LOSERS: Stock[] = [
  { symbol: "INTC", name: "Intel Corporation", price: 31.14, change: -0.42, changePercent: -1.33, volume: "37.9M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, volume: "212.8M" },
  { symbol: "NFLX", name: "Netflix, Inc.", price: 648.12, change: -4.11, changePercent: -0.63, volume: "4.1M" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, change: -0.89, changePercent: -0.46, volume: "31.4M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: -0.51, changePercent: -0.12, volume: "19.6M" },
]

export const LATEST_NEWS: NewsArticle[] = [
  {
    id: "1",
    ticker: "AAPL",
    headline: "Apple Hits New All-Time High Ahead of Earnings Report",
    source: "Reuters",
    summary: "Apple shares surged to a record high as investors anticipate strong iPhone sales figures in the upcoming quarterly earnings report.",
    timeAgo: "2h ago",
    url: "#",
  },
  {
    id: "2",
    ticker: "NVDA",
    headline: "NVIDIA's AI Chip Demand Remains Robust Despite Export Restrictions",
    source: "Bloomberg",
    summary: "NVIDIA continues to see strong demand for its H100 and upcoming Blackwell chips as enterprises accelerate AI infrastructure spending.",
    timeAgo: "4h ago",
    url: "#",
  },
  {
    id: "3",
    ticker: "TSLA",
    headline: "Tesla Deliveries Beat Analyst Expectations for Third Straight Quarter",
    source: "CNBC",
    summary: "Tesla reported better-than-expected vehicle deliveries, easing concerns about demand slowdown in the EV market.",
    timeAgo: "6h ago",
    url: "#",
  },
]

export const DEFAULT_WATCHLIST: WatchlistStock[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, marketCap: "$3.28T", volume: "54.2M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, marketCap: "$3.21T", volume: "212.8M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, marketCap: "$793.4B", volume: "88.1M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, marketCap: "$3.09T", volume: "19.6M" },
]

export const STOCK_DETAILS: Record<string, StockDetail> = {
  AAPL: {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 213.49,
    change: 2.31,
    changePercent: 1.09,
    open: 211.52,
    high: 214.20,
    low: 210.84,
    volume: "54.2M",
    marketCap: "$3.28T",
    peRatio: "33.2",
    dividend: "0.96%",
    sector: "Technology",
    employees: "161,000",
    description: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.",
  },
  NVDA: {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: 131.38,
    change: -1.62,
    changePercent: -1.22,
    open: 133.10,
    high: 133.85,
    low: 130.52,
    volume: "212.8M",
    marketCap: "$3.21T",
    peRatio: "68.4",
    dividend: "0.03%",
    sector: "Technology",
    employees: "29,600",
    description: "NVIDIA Corporation provides graphics, and compute and networking solutions in the United States, Taiwan, China, and internationally.",
  },
  TSLA: {
    symbol: "TSLA",
    name: "Tesla, Inc.",
    price: 248.23,
    change: 5.74,
    changePercent: 2.37,
    open: 243.10,
    high: 249.80,
    low: 242.55,
    volume: "88.1M",
    marketCap: "$793.4B",
    peRatio: "79.1",
    dividend: "—",
    sector: "Consumer Cyclical",
    employees: "140,473",
    description: "Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems.",
  },
}
