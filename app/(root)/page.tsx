import StockCard from "@/components/StockCard"
import NewsCard from "@/components/NewsCard"
import SectorPerformance from "@/components/SectorPerformance"
import GainersLosers from "@/components/GainersLosers"
import PortfolioSummary from "@/components/PortfolioSummary"
import { TrendingUp, BarChart2, Activity, Newspaper } from "lucide-react"
import type { NewsArticle } from "@/lib/types"

const TRENDING_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, volume: "54.2M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, volume: "212.8M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, volume: "88.1M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, volume: "19.6M" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, change: -0.89, changePercent: -0.46, volume: "31.4M" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, change: 3.02, changePercent: 1.77, volume: "22.7M" },
]

const MARKET_STATS = [
  { label: "S&P 500", value: "5,308.13", change: "+0.87%", positive: true },
  { label: "NASDAQ", value: "16,742.39", change: "+1.03%", positive: true },
  { label: "DOW JONES", value: "39,069.11", change: "-0.12%", positive: false },
]

const LATEST_NEWS: NewsArticle[] = [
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

const Page = () => {
  return (
    <div className="flex min-h-screen home-wrapper">
      <div className="container py-8 w-full space-y-10">

        {/* Market Bar */}
        <div className="flex flex-wrap gap-4">
          {MARKET_STATS.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3">
              <Activity className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
              <span className="text-sm font-bold text-gray-200">{stat.value}</span>
              <span className={`text-sm font-semibold ${stat.positive ? "text-teal-400" : "text-red-500"}`}>
                {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* Hero */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-yellow-400">
            <TrendingUp className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-widest">Market Overview</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-100">
            Trending <span className="text-yellow-400">Stocks</span>
          </h1>
          <p className="text-gray-500 text-base max-w-lg">
            Track real-time prices, monitor your watchlist, and stay ahead of the market.
          </p>
        </div>

        {/* Stock Grid */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-300">Most Active</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {TRENDING_STOCKS.map((stock) => (
              <StockCard key={stock.symbol} {...stock} />
            ))}
          </div>
        </div>

        {/* Gainers & Losers */}
        <GainersLosers />

        {/* Sector Performance + Portfolio */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SectorPerformance />
          <PortfolioSummary />
        </div>

        {/* News Section */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Newspaper className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-300">Latest Market News</h2>
          </div>
          <div className="watchlist-news">
            {LATEST_NEWS.map((article) => (
              <NewsCard key={article.id} {...article} />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Page
