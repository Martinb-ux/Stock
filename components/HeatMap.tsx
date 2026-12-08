const HEATMAP_DATA = [
  {
    sector: "Technology",
    stocks: [
      { symbol: "NVDA", changePercent: -1.22 },
      { symbol: "AAPL", changePercent: 1.09 },
      { symbol: "MSFT", changePercent: 0.28 },
      { symbol: "AMD", changePercent: 1.89 },
      { symbol: "INTC", changePercent: -1.33 },
      { symbol: "CRM", changePercent: 0.57 },
    ],
  },
  {
    sector: "Consumer",
    stocks: [
      { symbol: "AMZN", changePercent: -0.46 },
      { symbol: "TSLA", changePercent: 2.37 },
      { symbol: "NFLX", changePercent: -0.63 },
      { symbol: "UBER", changePercent: 1.32 },
    ],
  },
  {
    sector: "Comm. Services",
    stocks: [
      { symbol: "GOOGL", changePercent: 1.77 },
      { symbol: "META", changePercent: 4.21 },
    ],
  },
]

function getHeatColor(changePercent: number): string {
  if (changePercent >= 3) return "bg-teal-400 text-gray-900"
  if (changePercent >= 1.5) return "bg-teal-500/70 text-gray-100"
  if (changePercent >= 0.5) return "bg-teal-600/50 text-gray-200"
  if (changePercent >= 0) return "bg-teal-700/40 text-gray-300"
  if (changePercent >= -0.5) return "bg-red-700/40 text-gray-300"
  if (changePercent >= -1.5) return "bg-red-600/50 text-gray-200"
  return "bg-red-500/70 text-gray-100"
}

const HeatMap = () => {
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-200">Market Heatmap</h2>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <span className="h-3 w-3 rounded-sm bg-red-500/70 inline-block" />
          <span>Bear</span>
          <span className="ml-2 h-3 w-3 rounded-sm bg-teal-400 inline-block" />
          <span>Bull</span>
        </div>
      </div>

      <div className="space-y-4">
        {HEATMAP_DATA.map((group) => (
          <div key={group.sector}>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{group.sector}</p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {group.stocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className={`${getHeatColor(stock.changePercent)} rounded-lg p-2 text-center transition-transform hover:scale-105 cursor-pointer`}
                >
                  <p className="text-xs font-bold">{stock.symbol}</p>
                  <p className="text-xs font-medium mt-0.5">
                    {stock.changePercent >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HeatMap
