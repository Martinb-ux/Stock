import { cn } from "@/lib/utils"

interface TickerSymbolProps {
  symbol: string
  size?: "sm" | "md" | "lg"
  className?: string
}

const SIZE_STYLES = {
  sm: "text-xs px-1.5 py-0.5",
  md: "text-sm px-2 py-0.5",
  lg: "text-base px-2.5 py-1",
}

const TickerSymbol = ({ symbol, size = "md", className }: TickerSymbolProps) => {
  return (
    <span
      className={cn(
        "font-mono font-semibold text-yellow-400 bg-yellow-400/10 rounded border border-yellow-400/20",
        SIZE_STYLES[size],
        className
      )}
    >
      {symbol}
    </span>
  )
}

export default TickerSymbol
