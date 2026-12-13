"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const RANGES = ["1D", "5D", "1M", "3M", "6M", "1Y", "5Y"] as const
type Range = (typeof RANGES)[number]

interface TimeRangeSelectorProps {
  defaultRange?: Range
  onChange?: (range: Range) => void
  className?: string
}

const TimeRangeSelector = ({ defaultRange = "1M", onChange, className }: TimeRangeSelectorProps) => {
  const [active, setActive] = useState<Range>(defaultRange)

  const handleSelect = (range: Range) => {
    setActive(range)
    onChange?.(range)
  }

  return (
    <div className={cn("flex gap-1", className)}>
      {RANGES.map((range) => (
        <button
          key={range}
          onClick={() => handleSelect(range)}
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-medium transition-all",
            active === range
              ? "bg-yellow-400/15 text-yellow-400 border border-yellow-500/30"
              : "text-gray-500 hover:text-gray-300 border border-transparent"
          )}
        >
          {range}
        </button>
      ))}
    </div>
  )
}

export default TimeRangeSelector
