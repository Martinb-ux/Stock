import { cn } from "@/lib/utils"

type RiskLevel = "low" | "medium" | "high" | "very-high"

interface RiskBadgeProps {
  level: RiskLevel
  className?: string
}

const RISK_CONFIG: Record<RiskLevel, { label: string; style: string }> = {
  low: { label: "Low Risk", style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  medium: { label: "Medium Risk", style: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30" },
  high: { label: "High Risk", style: "bg-orange-500/15 text-orange-400 border-orange-500/30" },
  "very-high": { label: "Very High Risk", style: "bg-red-500/15 text-red-400 border-red-500/30" },
}

const RiskBadge = ({ level, className }: RiskBadgeProps) => {
  const { label, style } = RISK_CONFIG[level]
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", style, className)}>
      {label}
    </span>
  )
}

export default RiskBadge
