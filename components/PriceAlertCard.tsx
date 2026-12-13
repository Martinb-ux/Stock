import { Bell, TrendingUp, TrendingDown, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface PriceAlertCardProps {
  symbol: string
  targetPrice: number
  currentPrice: number
  type: "above" | "below"
  onRemove?: () => void
}

const PriceAlertCard = ({ symbol, targetPrice, currentPrice, type, onRemove }: PriceAlertCardProps) => {
  const triggered = type === "above" ? currentPrice >= targetPrice : currentPrice <= targetPrice
  const Icon = type === "above" ? TrendingUp : TrendingDown

  return (
    <div className={cn(
      "flex items-center justify-between p-3 rounded-lg border transition-colors",
      triggered
        ? "bg-yellow-400/10 border-yellow-500/40"
        : "bg-gray-800 border-gray-700"
    )}>
      <div className="flex items-center gap-3">
        <div className={cn("p-1.5 rounded-md", triggered ? "bg-yellow-400/20" : "bg-gray-700")}>
          {triggered
            ? <Bell className="h-4 w-4 text-yellow-400" />
            : <Icon className="h-4 w-4 text-gray-400" />
          }
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-200">{symbol}</p>
          <p className="text-xs text-gray-500">
            Alert {type} <span className="text-gray-300">${targetPrice.toFixed(2)}</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={cn("text-sm font-semibold", triggered ? "text-yellow-400" : "text-gray-400")}>
          ${currentPrice.toFixed(2)}
        </span>
        {onRemove && (
          <button onClick={onRemove} className="text-gray-600 hover:text-gray-400 transition-colors">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default PriceAlertCard
