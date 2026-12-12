"use client"

import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface SortHeaderProps {
  label: string
  sortKey: string
  activeKey: string
  direction: "asc" | "desc"
  onSort: (key: string) => void
  className?: string
}

const SortHeader = ({ label, sortKey, activeKey, direction, onSort, className }: SortHeaderProps) => {
  const isActive = sortKey === activeKey

  return (
    <button
      onClick={() => onSort(sortKey)}
      className={cn(
        "flex items-center gap-1 text-xs font-medium transition-colors",
        isActive ? "text-yellow-400" : "text-gray-500 hover:text-gray-300",
        className
      )}
    >
      {label}
      {isActive ? (
        direction === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
      ) : (
        <ChevronsUpDown className="h-3 w-3 opacity-50" />
      )}
    </button>
  )
}

export default SortHeader
