import StockCard from "@/components/StockCard"
import NewsCard from "@/components/NewsCard"
import SectorPerformance from "@/components/SectorPerformance"
import GainersLosers from "@/components/GainersLosers"
import PortfolioSummary from "@/components/PortfolioSummary"
import CryptoWidget from "@/components/CryptoWidget"
import EconomicCalendar from "@/components/EconomicCalendar"
import HeatMap from "@/components/HeatMap"
import FearGreedIndex from "@/components/FearGreedIndex"
import TopETFs from "@/components/TopETFs"
import { TrendingUp, BarChart2, Activity, Newspaper } from "lucide-react"
import { TRENDING_STOCKS, MARKET_INDICES, LATEST_NEWS } from "@/lib/data"

const Page = () => {
  return (
    <div className="flex min-h-screen home-wrapper">
      <div className="container py-8 w-full space-y-10">

        {/* Market Bar */}
        <div className="flex flex-wrap gap-4">
          {MARKET_INDICES.map((stat) => (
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

        {/* Sector Performance + Portfolio + Crypto */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SectorPerformance />
          <PortfolioSummary />
          <CryptoWidget />
        </div>

        {/* Heatmap + Economic Calendar + Fear & Greed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <HeatMap />
          </div>
          <div className="flex flex-col gap-6">
            <FearGreedIndex />
            <TopETFs />
          </div>
        </div>
        <EconomicCalendar />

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
