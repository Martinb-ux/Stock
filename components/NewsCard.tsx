import Link from "next/link"
import { ExternalLink } from "lucide-react"

interface NewsCardProps {
  ticker: string
  headline: string
  source: string
  summary: string
  timeAgo: string
  url: string
}

const NewsCard = ({ ticker, headline, source, summary, timeAgo, url }: NewsCardProps) => {
  return (
    <Link href={url} target="_blank" rel="noopener noreferrer">
      <div className="news-item group">
        <span className="news-tag">{ticker}</span>
        <h3 className="news-title group-hover:text-yellow-400 transition-colors">{headline}</h3>
        <div className="news-meta gap-2">
          <span className="font-medium text-gray-400">{source}</span>
          <span>·</span>
          <span>{timeAgo}</span>
        </div>
        <p className="news-summary">{summary}</p>
        <span className="news-cta flex items-center gap-1 text-sm">
          Read more <ExternalLink className="h-3 w-3" />
        </span>
      </div>
    </Link>
  )
}

export default NewsCard
