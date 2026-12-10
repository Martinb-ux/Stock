import Link from "next/link"
import { TrendingUp, TrendingDown, ArrowLeft, BarChart2, Activity } from "lucide-react"
import StatCard from "@/components/StatCard"

const ALL_GAINERS = [
  { symbol: "META", name: "Meta Platforms, Inc.", price: 511.84, change: 20.65, changePercent: 4.21, volume: "15.3M", marketCap: "$1.30T" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 155.62, change: 4.84, changePercent: 3.15, volume: "43.7M", marketCap: "$251.8B" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, volume: "88.1M", marketCap: "$793.4B" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, change: 3.02, changePercent: 1.77, volume: "22.7M", marketCap: "$2.17T" },
  { symbol: "UBER", name: "Uber Technologies", price: 71.48, change: 0.93, changePercent: 1.32, volume: "11.8M", marketCap: "$151.2B" },
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, volume: "54.2M", marketCap: "$3.28T" },
  { symbol: "CRM", name: "Salesforce, Inc.", price: 272.33, change: 1.55, changePercent: 0.57, volume: "5.2M", marketCap: "$263.4B" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, volume: "19.6M", marketCap: "$3.09T" },
]

const ALL_LOSERS = [
  { symbol: "INTC", name: "Intel Corporation", price: 31.14, change: -0.42, changePercent: -1.33, volume: "37.9M", marketCap: "$132.1B" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, volume: "212.8M", marketCap: "$3.21T" },
  { symbol: "NFLX", name: "Netflix, Inc.", price: 648.12, change: -4.11, changePercent: -0.63, volume: "4.1M", marketCap: "$279.3B" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, change: -0.89, changePercent: -0.46, volume: "31.4M", marketCap: "$2.02T" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: -0.51, changePercent: -0.12, volume: "19.6M", marketCap: "$3.09T" },
]

interface MoverRowProps {
  rank: number
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  marketCap: string
  isPositive: boolean
}

const MoverRow = ({ rank, symbol, name, price, change, changePercent, volume, marketCap, isPositive }: MoverRowProps) => (
  <Link href={`/stock/${symbol}`}>
    <div className="flex items-center gap-4 py-4 px-4 border-b border-gray-700 last:border-0 hover:bg-gray-700/30 transition-colors rounded">
      <span className="text-sm text-gray-600 font-mono w-5 shrink-0">{rank}</span>
      <div className="flex-1 min-w-0">
        <span className="text-sm font-mono font-bold text-yellow-400">{symbol}</span>
        <p className="text-xs text-gray-500 truncate">{name}</p>
      </div>
      <div className="text-right hidden sm:block">
        <p className="text-xs text-gray-500">Vol</p>
        <p className="text-sm text-gray-400">{volume}</p>
      </div>
      <div className="text-right hidden md:block">
        <p className="text-xs text-gray-500">Mkt Cap</p>
        <p className="text-sm text-gray-400">{marketCap}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-200">${price.toFixed(2)}</p>
        <p className={`text-xs font-semibold flex items-center justify-end gap-0.5 ${isPositive ? "text-teal-400" : "text-red-500"}`}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {isPositive ? "+" : ""}{changePercent.toFixed(2)}%
        </p>
      </div>
    </div>
  </Link>
)

const MoversPage = () => {
  return (
    <div className="container py-8 space-y-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-yellow-400 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-gray-100">Market Movers</h1>
        <p className="text-gray-500 mt-1">Top gainers and losers for today</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Advancing" value="284" subValue="+12 from yesterday" icon={TrendingUp} positive={true} />
        <StatCard label="Declining" value="218" subValue="-8 from yesterday" icon={TrendingDown} positive={false} />
        <StatCard label="Unchanged" value="43" subValue="Flat on the day" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800 border border-gray-600 rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-700">
            <TrendingUp className="h-5 w-5 text-teal-400" />
            <h2 className="text-lg font-semibold text-gray-200">Top Gainers</h2>
          </div>
          <div>
            {ALL_GAINERS.map((stock, i) => (
              <MoverRow key={stock.symbol} rank={i + 1} {...stock} isPositive={true} />
            ))}
          </div>
        </div>

        <div className="bg-gray-800 border border-gray-600 rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-700">
            <TrendingDown className="h-5 w-5 text-red-500" />
            <h2 className="text-lg font-semibold text-gray-200">Top Losers</h2>
          </div>
          <div>
            {ALL_LOSERS.map((stock, i) => (
              <MoverRow key={stock.symbol} rank={i + 1} {...stock} isPositive={false} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoversPage
