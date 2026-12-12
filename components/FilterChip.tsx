"use client"

import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FilterChipProps {
  label: string
  active?: boolean
  onToggle?: () => void
  onRemove?: () => void
  className?: string
}

const FilterChip = ({ label, active = false, onToggle, onRemove, className }: FilterChipProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-all select-none",
        active
          ? "bg-yellow-400/10 border-yellow-500/40 text-yellow-400"
          : "bg-gray-800 border-gray-600 text-gray-400 hover:border-gray-400 hover:text-gray-200",
        className
      )}
      onClick={onToggle}
    >
      {label}
      {onRemove && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove() }}
          className="hover:text-white transition-colors"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  )
}

export default FilterChip
