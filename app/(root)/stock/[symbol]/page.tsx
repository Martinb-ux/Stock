import { TrendingUp, TrendingDown, Star, ArrowLeft, Building2, Users, DollarSign } from "lucide-react"
import Link from "next/link"

const MOCK_DATA: Record<string, {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  open: number
  high: number
  low: number
  volume: string
  marketCap: string
  peRatio: string
  dividend: string
  sector: string
  employees: string
  description: string
}> = {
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

const DEFAULT_STOCK = {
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
  const stock = MOCK_DATA[symbol.toUpperCase()] ?? { ...DEFAULT_STOCK, symbol: symbol.toUpperCase() }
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
            <span className="text-sm text-gray-500">{stock.sector}</span>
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
          <div className={`flex items-center gap-1.5 text-lg font-semibold ${isPositive ? "text-teal-400" : "text-red-500"}`}>
            {isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
            {isPositive ? "+" : ""}{stock.change.toFixed(2)} ({isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%)
          </div>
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
    </div>
  )
}

export default StockDetailPage
