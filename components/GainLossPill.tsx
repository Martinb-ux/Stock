import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface GainLossPillProps {
  value: number
  prefix?: string
  className?: string
}

const GainLossPill = ({ value, prefix = "$", className }: GainLossPillProps) => {
  const isPositive = value >= 0

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold",
        isPositive
          ? "bg-emerald-500/15 text-emerald-400"
          : "bg-red-500/15 text-red-400",
        className
      )}
    >
      {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
      {isPositive ? "+" : ""}{prefix}{Math.abs(value).toFixed(2)}
    </span>
  )
}

export default GainLossPill
