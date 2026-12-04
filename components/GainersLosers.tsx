import Link from "next/link"
import { TrendingUp, TrendingDown } from "lucide-react"

const TOP_GAINERS = [
  { symbol: "META", name: "Meta Platforms", price: 511.84, changePercent: 4.21 },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 155.62, changePercent: 3.15 },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, changePercent: 2.37 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, changePercent: 1.77 },
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, changePercent: 1.09 },
]

const TOP_LOSERS = [
  { symbol: "INTC", name: "Intel Corporation", price: 31.14, changePercent: -1.33 },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, changePercent: -1.22 },
  { symbol: "NFLX", name: "Netflix, Inc.", price: 648.12, changePercent: -0.63 },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, changePercent: -0.46 },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, changePercent: -0.28 },
]

interface StockRowProps {
  symbol: string
  name: string
  price: number
  changePercent: number
  isPositive: boolean
}

const StockRow = ({ symbol, name, price, changePercent, isPositive }: StockRowProps) => (
  <Link href={`/stock/${symbol}`}>
    <div className="flex items-center justify-between py-2.5 border-b border-gray-700 last:border-0 hover:bg-gray-700/30 px-2 rounded transition-colors">
      <div>
        <span className="text-sm font-mono font-bold text-yellow-400">{symbol}</span>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{name}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-200">${price.toFixed(2)}</p>
        <p className={`text-xs font-medium flex items-center justify-end gap-0.5 ${isPositive ? "text-teal-400" : "text-red-500"}`}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {isPositive ? "+" : ""}{changePercent.toFixed(2)}%
        </p>
      </div>
    </div>
  </Link>
)

const GainersLosers = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gray-800 border border-gray-600 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-teal-400" />
          <h2 className="text-lg font-semibold text-gray-200">Top Gainers</h2>
        </div>
        <div>
          {TOP_GAINERS.map((stock) => (
            <StockRow key={stock.symbol} {...stock} isPositive={true} />
          ))}
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-600 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingDown className="h-5 w-5 text-red-500" />
          <h2 className="text-lg font-semibold text-gray-200">Top Losers</h2>
        </div>
        <div>
          {TOP_LOSERS.map((stock) => (
            <StockRow key={stock.symbol} {...stock} isPositive={false} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default GainersLosers
