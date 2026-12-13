import Link from "next/link"
import { cn } from "@/lib/utils"
import TickerSymbol from "@/components/TickerSymbol"
import ChangePercent from "@/components/ChangePercent"

interface StockListItemProps {
  symbol: string
  name: string
  price: number
  changePercent: number
  volume?: string
  rank?: number
  className?: string
}

const StockListItem = ({ symbol, name, price, changePercent, volume, rank, className }: StockListItemProps) => {
  return (
    <Link
      href={`/stock/${symbol}`}
      className={cn(
        "flex items-center justify-between py-3 px-4 rounded-lg hover:bg-gray-700/50 transition-colors group",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {rank && <span className="text-xs text-gray-600 w-4 text-right">{rank}</span>}
        <div>
          <TickerSymbol symbol={symbol} size="sm" />
          <p className="text-xs text-gray-500 mt-0.5 truncate max-w-[140px]">{name}</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-right">
        {volume && <span className="text-xs text-gray-500 hidden sm:block">{volume}</span>}
        <div>
          <p className="text-sm font-semibold text-gray-200 tabular-nums">${price.toFixed(2)}</p>
          <ChangePercent value={changePercent} size="sm" />
        </div>
      </div>
    </Link>
  )
}

export default StockListItem
