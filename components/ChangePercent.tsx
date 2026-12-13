import { cn } from "@/lib/utils"

interface ChangePercentProps {
  value: number
  size?: "sm" | "md" | "lg"
  showBg?: boolean
  className?: string
}

const SIZE_STYLES = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
}

const ChangePercent = ({ value, size = "md", showBg = false, className }: ChangePercentProps) => {
  const isPositive = value >= 0
  const isNeutral = value === 0

  return (
    <span
      className={cn(
        "font-semibold tabular-nums",
        SIZE_STYLES[size],
        isNeutral
          ? "text-gray-400"
          : isPositive
          ? "text-emerald-400"
          : "text-red-400",
        showBg && !isNeutral && (isPositive ? "bg-emerald-400/10 px-1.5 py-0.5 rounded" : "bg-red-400/10 px-1.5 py-0.5 rounded"),
        className
      )}
    >
      {isPositive && !isNeutral ? "+" : ""}{value.toFixed(2)}%
    </span>
  )
}

export default ChangePercent
