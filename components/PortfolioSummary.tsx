import { TrendingUp, DollarSign, PieChart } from "lucide-react"

const HOLDINGS = [
  { symbol: "AAPL", shares: 10, price: 213.49, allocation: 32 },
  { symbol: "NVDA", shares: 15, price: 131.38, allocation: 28 },
  { symbol: "TSLA", shares: 5, price: 248.23, allocation: 18 },
  { symbol: "MSFT", shares: 3, price: 415.72, allocation: 14 },
  { symbol: "GOOGL", shares: 4, price: 173.95, allocation: 8 },
]

const ALLOCATION_COLORS = [
  "bg-yellow-400",
  "bg-teal-400",
  "bg-blue-600",
  "bg-purple-500",
  "bg-orange-500",
]

const PortfolioSummary = () => {
  const totalValue = HOLDINGS.reduce((sum, h) => sum + h.shares * h.price, 0)
  const dailyGain = 284.52
  const dailyGainPercent = 1.07

  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-6">
      <div className="flex items-center gap-2">
        <PieChart className="h-5 w-5 text-yellow-400" />
        <h2 className="text-lg font-semibold text-gray-200">Portfolio Summary</h2>
      </div>

      {/* Total Value */}
      <div className="bg-gray-700/50 rounded-lg p-4 space-y-1">
        <p className="text-xs text-gray-500 uppercase tracking-wider">Total Value</p>
        <div className="flex items-end gap-3">
          <span className="text-3xl font-bold text-gray-100">
            ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-teal-400">
          <TrendingUp className="h-4 w-4" />
          +${dailyGain.toFixed(2)} (+{dailyGainPercent.toFixed(2)}%) today
        </div>
      </div>

      {/* Allocation Bar */}
      <div className="space-y-2">
        <p className="text-xs text-gray-500 uppercase tracking-wider">Allocation</p>
        <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
          {HOLDINGS.map((h, i) => (
            <div
              key={h.symbol}
              className={`${ALLOCATION_COLORS[i]} h-full`}
              style={{ width: `${h.allocation}%` }}
              title={`${h.symbol}: ${h.allocation}%`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-2">
          {HOLDINGS.map((h, i) => (
            <div key={h.symbol} className="flex items-center gap-1.5">
              <div className={`h-2.5 w-2.5 rounded-full ${ALLOCATION_COLORS[i]}`} />
              <span className="text-xs text-gray-400">{h.symbol} {h.allocation}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Holdings Table */}
      <div className="space-y-2">
        <p className="text-xs text-gray-500 uppercase tracking-wider">Holdings</p>
        <div className="space-y-1">
          {HOLDINGS.map((h) => (
            <div key={h.symbol} className="flex items-center justify-between py-1.5 border-b border-gray-700 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono font-bold text-yellow-400">{h.symbol}</span>
                <span className="text-xs text-gray-500">{h.shares} shares</span>
              </div>
              <div className="flex items-center gap-1 text-sm font-semibold text-gray-200">
                <DollarSign className="h-3.5 w-3.5 text-gray-500" />
                {(h.shares * h.price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PortfolioSummary
