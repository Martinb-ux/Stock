import { cn } from "@/lib/utils"
import MiniChart from "@/components/MiniChart"

interface MarketIndexCardProps {
  name: string
  value: number
  change: number
  changePercent: number
  data?: number[]
  className?: string
}

const MarketIndexCard = ({ name, value, change, changePercent, data = [], className }: MarketIndexCardProps) => {
  const isPositive = change >= 0

  return (
    <div className={cn("bg-gray-800 border border-gray-700 rounded-xl p-4 flex items-center justify-between", className)}>
      <div className="space-y-1">
        <p className="text-xs text-gray-500 font-medium">{name}</p>
        <p className="text-lg font-bold text-gray-100 tabular-nums">{value.toLocaleString()}</p>
        <div className="flex items-center gap-2">
          <span className={cn("text-xs font-semibold tabular-nums", isPositive ? "text-emerald-400" : "text-red-400")}>
            {isPositive ? "+" : ""}{change.toFixed(2)}
          </span>
          <span className={cn("text-xs font-semibold tabular-nums", isPositive ? "text-emerald-400" : "text-red-400")}>
            ({isPositive ? "+" : ""}{changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
      {data.length > 1 && (
        <MiniChart data={data} positive={isPositive} width={80} height={36} />
      )}
    </div>
  )
}

export default MarketIndexCard
