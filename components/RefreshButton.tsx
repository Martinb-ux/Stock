"use client"

import { RefreshCw } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface RefreshButtonProps {
  onRefresh?: () => void | Promise<void>
  className?: string
}

const RefreshButton = ({ onRefresh, className }: RefreshButtonProps) => {
  const [spinning, setSpinning] = useState(false)

  const handleClick = async () => {
    setSpinning(true)
    await onRefresh?.()
    setTimeout(() => setSpinning(false), 600)
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-600 text-gray-400 hover:border-gray-400 hover:text-gray-200 text-xs font-medium transition-colors",
        className
      )}
    >
      <RefreshCw className={cn("h-3.5 w-3.5 transition-transform", spinning && "animate-spin")} />
      Refresh
    </button>
  )
}

export default RefreshButton
