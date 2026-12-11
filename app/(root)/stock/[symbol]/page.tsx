import { TrendingUp, TrendingDown, Star, ArrowLeft, Building2, Users, DollarSign } from "lucide-react"
import Link from "next/link"
import { STOCK_DETAILS } from "@/lib/data"
import type { StockDetail } from "@/lib/types"
import Badge from "@/components/Badge"
import ChangeIndicator from "@/components/ChangeIndicator"
import WeekRange from "@/components/WeekRange"

const DEFAULT_STOCK: StockDetail = {
  symbol: "—",
  name: "Unknown Stock",
  price: 0,
  change: 0,
  changePercent: 0,
  open: 0,
  high: 0,
  low: 0,
  volume: "—",
  marketCap: "—",
  peRatio: "—",
  dividend: "—",
  sector: "—",
  employees: "—",
  description: "No data available for this stock.",
}

interface PageProps {
  params: Promise<{ symbol: string }>
}

const StockDetailPage = async ({ params }: PageProps) => {
  const { symbol } = await params
  const stock = STOCK_DETAILS[symbol.toUpperCase()] ?? { ...DEFAULT_STOCK, symbol: symbol.toUpperCase() }
  const isPositive = stock.change >= 0

  return (
    <div className="container py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-yellow-400 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-sm font-mono font-semibold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded">
              {stock.symbol}
            </span>
            <Badge label={stock.sector} variant="info" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-100">{stock.name}</h1>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-600 text-gray-400 hover:border-yellow-500 hover:text-yellow-400 transition-colors w-fit">
          <Star className="h-4 w-4" />
          Add to Watchlist
        </button>
      </div>

      {/* Price */}
      <div className="bg-gray-800 border border-gray-600 rounded-xl p-6">
        <div className="flex flex-wrap items-end gap-4">
          <span className="text-4xl md:text-5xl font-bold text-gray-100">${stock.price.toFixed(2)}</span>
          <ChangeIndicator change={stock.change} changePercent={stock.changePercent} size="lg" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-600">
          {[
            { label: "Open", value: `$${stock.open.toFixed(2)}` },
            { label: "High", value: `$${stock.high.toFixed(2)}` },
            { label: "Low", value: `$${stock.low.toFixed(2)}` },
            { label: "Volume", value: stock.volume },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className="text-base font-semibold text-gray-200">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Key Stats */}
        <div className="lg:col-span-1 bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-yellow-400" />
            Key Statistics
          </h2>
          <div className="space-y-3">
            {[
              { label: "Market Cap", value: stock.marketCap },
              { label: "P/E Ratio", value: stock.peRatio },
              { label: "Dividend Yield", value: stock.dividend },
              { label: "Sector", value: stock.sector },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                <span className="text-sm text-gray-500">{item.label}</span>
                <span className="text-sm font-semibold text-gray-200">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-yellow-400" />
            About
          </h2>
          <p className="text-gray-400 leading-relaxed">{stock.description}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 pt-2">
            <Users className="h-4 w-4" />
            <span>{stock.employees} employees</span>
          </div>
        </div>
      </div>

      {stock.weekLow52 && stock.weekHigh52 && (
        <WeekRange low={stock.weekLow52} high={stock.weekHigh52} current={stock.price} />
      )}
    </div>
  )
}

export default StockDetailPage
