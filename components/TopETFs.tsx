import { TrendingUp, TrendingDown, BarChart2 } from "lucide-react"

const ETFS = [
  { symbol: "SPY", name: "SPDR S&P 500 ETF", price: 528.42, change: 4.61, changePercent: 0.88, volume: "62.4M", aum: "$527.3B" },
  { symbol: "QQQ", name: "Invesco NASDAQ 100 ETF", price: 484.17, change: 5.02, changePercent: 1.05, volume: "38.1M", aum: "$249.8B" },
  { symbol: "VTI", name: "Vanguard Total Stock Market ETF", price: 248.33, change: 1.92, changePercent: 0.78, volume: "3.2M", aum: "$421.6B" },
  { symbol: "IWM", name: "iShares Russell 2000 ETF", price: 232.14, change: -1.08, changePercent: -0.46, volume: "21.7M", aum: "$72.4B" },
  { symbol: "GLD", name: "SPDR Gold Shares ETF", price: 241.88, change: -0.74, changePercent: -0.31, volume: "7.8M", aum: "$69.1B" },
  { symbol: "ARKK", name: "ARK Innovation ETF", price: 58.24, change: 1.43, changePercent: 2.52, volume: "9.3M", aum: "$7.2B" },
]

const TopETFs = () => {
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-2">
        <BarChart2 className="h-5 w-5 text-yellow-400" />
        <h2 className="text-lg font-semibold text-gray-200">Top ETFs</h2>
      </div>

      <div className="space-y-1">
        {ETFS.map((etf) => {
          const isPositive = etf.change >= 0
          return (
            <div
              key={etf.symbol}
              className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0 hover:bg-gray-700/30 px-2 rounded transition-colors cursor-pointer"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-bold text-yellow-400">{etf.symbol}</span>
                  <span className="text-xs text-gray-500 hidden sm:block truncate">{etf.name}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">AUM: {etf.aum}</p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="text-sm font-semibold text-gray-200">${etf.price.toFixed(2)}</p>
                <p className={`text-xs font-semibold flex items-center justify-end gap-0.5 ${isPositive ? "text-teal-400" : "text-red-500"}`}>
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {isPositive ? "+" : ""}{etf.changePercent.toFixed(2)}%
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TopETFs
