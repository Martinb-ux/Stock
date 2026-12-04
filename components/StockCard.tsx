import Link from "next/link"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StockCardProps {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume?: string
}

const StockCard = ({ symbol, name, price, change, changePercent, volume }: StockCardProps) => {
  const isPositive = change >= 0

  return (
    <Link href={`/stock/${symbol}`}>
      <div className="bg-gray-800 border border-gray-600 rounded-xl p-5 hover:border-gray-500 hover:bg-gray-700/50 transition-all duration-200 cursor-pointer group">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className="text-xs font-mono font-semibold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded">
              {symbol}
            </span>
            <p className="text-gray-400 text-sm mt-2 line-clamp-1">{name}</p>
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded ${isPositive ? "text-teal-400 bg-teal-400/10" : "text-red-500 bg-red-500/10"}`}>
            {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            {isPositive ? "+" : ""}{changePercent.toFixed(2)}%
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-100">${price.toFixed(2)}</p>
            <p className={`text-sm font-medium mt-0.5 ${isPositive ? "text-teal-400" : "text-red-500"}`}>
              {isPositive ? "+" : ""}{change.toFixed(2)}
            </p>
          </div>
          {volume && (
            <p className="text-xs text-gray-500">Vol: {volume}</p>
          )}
        </div>
      </div>
    </Link>
  )
}

export default StockCard
