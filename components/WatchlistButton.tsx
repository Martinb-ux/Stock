"use client"

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface WatchlistButtonProps {
  symbol: string
  isWatched: boolean
  onToggle: (symbol: string) => void
  className?: string
}

const WatchlistButton = ({ symbol, isWatched, onToggle, className }: WatchlistButtonProps) => {
  return (
    <button
      onClick={() => onToggle(symbol)}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all",
        isWatched
          ? "bg-yellow-400/10 border-yellow-500/40 text-yellow-400 hover:bg-yellow-400/20"
          : "bg-transparent border-gray-600 text-gray-500 hover:border-gray-400 hover:text-gray-300"
      )}
      aria-label={isWatched ? "Remove from watchlist" : "Add to watchlist"}
    >
      <Star className={cn("h-3.5 w-3.5", isWatched && "fill-yellow-400")} />
      {isWatched ? "Watching" : "Watch"}
    </button>
  )
}

export default WatchlistButton
