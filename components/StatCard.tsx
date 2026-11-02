import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: string
  subValue?: string
  icon: LucideIcon
  positive?: boolean
  className?: string
}

const StatCard = ({ label, value, subValue, icon: Icon, positive, className }: StatCardProps) => {
  return (
    <div className={cn("bg-gray-800 border border-gray-600 rounded-xl p-5", className)}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <div className="bg-gray-700 p-2 rounded-lg">
          <Icon className="h-4 w-4 text-yellow-400" />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-100">{value}</p>
      {subValue && (
        <p className={cn("text-sm font-medium mt-1", positive === undefined ? "text-gray-500" : positive ? "text-teal-400" : "text-red-500")}>
          {subValue}
        </p>
      )}
    </div>
  )
}

export default StatCard
