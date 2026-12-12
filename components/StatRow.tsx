import { cn } from "@/lib/utils"

interface StatItem {
  label: string
  value: string | number
  highlight?: boolean
}

interface StatRowProps {
  stats: StatItem[]
  className?: string
}

const StatRow = ({ stats, className }: StatRowProps) => {
  return (
    <div className={cn("flex flex-wrap gap-6", className)}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-0.5">
          <span className="text-xs text-gray-500">{stat.label}</span>
          <span className={cn("text-sm font-semibold", stat.highlight ? "text-yellow-400" : "text-gray-200")}>
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  )
}

export default StatRow
