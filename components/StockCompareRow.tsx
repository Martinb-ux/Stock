import { cn } from "@/lib/utils"
import TickerSymbol from "@/components/TickerSymbol"
import ChangePercent from "@/components/ChangePercent"

interface StockCompareRowProps {
  symbolA: string
  symbolB: string
  valueA: number
  valueB: number
  label: string
  format?: (val: number) => string
  className?: string
}

const defaultFormat = (val: number) => val.toFixed(2)

const StockCompareRow = ({ symbolA, symbolB, valueA, valueB, label, format = defaultFormat, className }: StockCompareRowProps) => {
  const winner = valueA >= valueB ? "a" : "b"

  return (
    <div className={cn("grid grid-cols-3 items-center py-2.5 border-b border-gray-700 last:border-0", className)}>
      <span className={cn("text-sm font-semibold tabular-nums", winner === "a" ? "text-gray-100" : "text-gray-500")}>
        {format(valueA)}
      </span>
      <span className="text-xs text-gray-500 text-center">{label}</span>
      <span className={cn("text-sm font-semibold tabular-nums text-right", winner === "b" ? "text-gray-100" : "text-gray-500")}>
        {format(valueB)}
      </span>
    </div>
  )
}

export default StockCompareRow
