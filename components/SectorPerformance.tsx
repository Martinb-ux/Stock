const SECTORS = [
  { name: "Technology", change: 1.42, color: "bg-teal-400" },
  { name: "Healthcare", change: 0.87, color: "bg-teal-400" },
  { name: "Financials", change: 0.34, color: "bg-teal-400" },
  { name: "Consumer Cyclical", change: -0.21, color: "bg-red-500" },
  { name: "Energy", change: -0.65, color: "bg-red-500" },
  { name: "Real Estate", change: -1.03, color: "bg-red-500" },
  { name: "Utilities", change: 0.12, color: "bg-teal-400" },
  { name: "Industrials", change: 0.58, color: "bg-teal-400" },
]

const SectorPerformance = () => {
  const max = Math.max(...SECTORS.map((s) => Math.abs(s.change)))

  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-gray-200">Sector Performance</h2>
      <div className="space-y-3">
        {SECTORS.map((sector) => {
          const width = `${(Math.abs(sector.change) / max) * 100}%`
          const isPositive = sector.change >= 0
          return (
            <div key={sector.name} className="flex items-center gap-3">
              <span className="text-sm text-gray-400 w-36 shrink-0">{sector.name}</span>
              <div className="flex-1 bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-2 rounded-full ${isPositive ? "bg-teal-400" : "bg-red-500"}`}
                  style={{ width }}
                />
              </div>
              <span className={`text-sm font-semibold w-14 text-right ${isPositive ? "text-teal-400" : "text-red-500"}`}>
                {isPositive ? "+" : ""}{sector.change.toFixed(2)}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SectorPerformance
