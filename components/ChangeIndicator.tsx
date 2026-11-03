import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChangeIndicatorProps {
  change: number
  changePercent: number
  showIcon?: boolean
  size?: "sm" | "md" | "lg"
  className?: string
}

const SIZE_STYLES = {
  sm: { text: "text-xs", icon: "h-3 w-3" },
  md: { text: "text-sm", icon: "h-3.5 w-3.5" },
  lg: { text: "text-base", icon: "h-4 w-4" },
}

const ChangeIndicator = ({ change, changePercent, showIcon = true, size = "md", className }: ChangeIndicatorProps) => {
  const isPositive = change > 0
  const isNeutral = change === 0
  const { text, icon } = SIZE_STYLES[size]

  return (
    <span
      className={cn(
        "flex items-center gap-1 font-semibold",
        text,
        isNeutral ? "text-gray-400" : isPositive ? "text-teal-400" : "text-red-500",
        className
      )}
    >
      {showIcon && (
        isNeutral
          ? <Minus className={icon} />
          : isPositive
          ? <TrendingUp className={icon} />
          : <TrendingDown className={icon} />
      )}
      {isPositive ? "+" : ""}{change.toFixed(2)} ({isPositive ? "+" : ""}{changePercent.toFixed(2)}%)
    </span>
  )
}

export default ChangeIndicator
