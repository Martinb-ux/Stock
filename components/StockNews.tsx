import { ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface NewsItem {
  title: string
  source: string
  time: string
  url?: string
  sentiment?: "positive" | "negative" | "neutral"
}

interface StockNewsProps {
  items: NewsItem[]
  className?: string
}

const SENTIMENT_STYLES = {
  positive: "border-l-emerald-500",
  negative: "border-l-red-500",
  neutral: "border-l-gray-600",
}

const StockNews = ({ items, className }: StockNewsProps) => {
  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(
            "pl-3 border-l-2",
            SENTIMENT_STYLES[item.sentiment ?? "neutral"]
          )}
        >
          <p className="text-sm text-gray-200 leading-snug">{item.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-gray-500">{item.source}</span>
            <span className="text-xs text-gray-600">·</span>
            <span className="text-xs text-gray-500">{item.time}</span>
            {item.url && (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-gray-600 hover:text-gray-400 transition-colors">
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default StockNews
