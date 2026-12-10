import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  showPercent?: boolean
  color?: "yellow" | "teal" | "red" | "blue"
  size?: "sm" | "md" | "lg"
  className?: string
}

const COLOR_STYLES = {
  yellow: "bg-yellow-400",
  teal: "bg-teal-400",
  red: "bg-red-500",
  blue: "bg-blue-600",
}

const SIZE_STYLES = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
}

const ProgressBar = ({
  value,
  max = 100,
  label,
  showPercent = false,
  color = "yellow",
  size = "md",
  className,
}: ProgressBarProps) => {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={cn("space-y-1.5", className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between">
          {label && <span className="text-xs text-gray-400">{label}</span>}
          {showPercent && <span className="text-xs text-gray-500">{percent.toFixed(0)}%</span>}
        </div>
      )}
      <div className={cn("w-full bg-gray-700 rounded-full overflow-hidden", SIZE_STYLES[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-500", COLOR_STYLES[color])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
