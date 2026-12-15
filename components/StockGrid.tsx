import { cn } from "@/lib/utils"
import StockCard from "@/components/StockCard"
import type { Stock } from "@/lib/types"

interface StockGridProps {
  stocks: Stock[]
  columns?: 2 | 3 | 4
  className?: string
}

const COLUMN_STYLES = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}

const StockGrid = ({ stocks, columns = 3, className }: StockGridProps) => {
  if (stocks.length === 0) return (
    <p className="text-sm text-gray-500 py-8 text-center">No stocks to display.</p>
  )

  return (
    <div className={cn("grid gap-4", COLUMN_STYLES[columns], className)}>
      {stocks.map((stock) => (
        <StockCard key={stock.symbol} stock={stock} />
      ))}
    </div>
  )
}

export default StockGrid
