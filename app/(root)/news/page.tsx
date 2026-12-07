import NewsCard from "@/components/NewsCard"
import { Newspaper } from "lucide-react"
import type { NewsArticle } from "@/lib/types"

const ALL_NEWS: NewsArticle[] = [
  {
    id: "1",
    ticker: "AAPL",
    headline: "Apple Hits New All-Time High Ahead of Earnings Report",
    source: "Reuters",
    summary: "Apple shares surged to a record high as investors anticipate strong iPhone sales figures in the upcoming quarterly earnings report.",
    timeAgo: "2h ago",
    url: "#",
  },
  {
    id: "2",
    ticker: "NVDA",
    headline: "NVIDIA's AI Chip Demand Remains Robust Despite Export Restrictions",
    source: "Bloomberg",
    summary: "NVIDIA continues to see strong demand for its H100 and upcoming Blackwell chips as enterprises accelerate AI infrastructure spending.",
    timeAgo: "4h ago",
    url: "#",
  },
  {
    id: "3",
    ticker: "TSLA",
    headline: "Tesla Deliveries Beat Analyst Expectations for Third Straight Quarter",
    source: "CNBC",
    summary: "Tesla reported better-than-expected vehicle deliveries, easing concerns about demand slowdown in the EV market.",
    timeAgo: "6h ago",
    url: "#",
  },
  {
    id: "4",
    ticker: "META",
    headline: "Meta's AI Assistant Reaches 500 Million Monthly Active Users",
    source: "The Verge",
    summary: "Meta announced its AI assistant has surpassed 500 million monthly active users, cementing its position as one of the most widely used AI tools globally.",
    timeAgo: "8h ago",
    url: "#",
  },
  {
    id: "5",
    ticker: "MSFT",
    headline: "Microsoft Azure Revenue Grows 33% as AI Services Drive Demand",
    source: "Wall Street Journal",
    summary: "Microsoft reported strong Azure cloud growth driven by AI workloads, with Copilot integrations seeing rapid enterprise adoption.",
    timeAgo: "10h ago",
    url: "#",
  },
  {
    id: "6",
    ticker: "AMZN",
    headline: "Amazon AWS Launches New AI Infrastructure Region in the US",
    source: "TechCrunch",
    summary: "Amazon Web Services announced a new dedicated AI infrastructure region to meet surging demand for large-scale model training and inference.",
    timeAgo: "12h ago",
    url: "#",
  },
  {
    id: "7",
    ticker: "GOOGL",
    headline: "Google DeepMind Releases Gemini Ultra 2.0 with Improved Reasoning",
    source: "Reuters",
    summary: "Google DeepMind unveiled the latest version of its Gemini model family, claiming significant improvements in math, coding, and multimodal reasoning benchmarks.",
    timeAgo: "14h ago",
    url: "#",
  },
  {
    id: "8",
    ticker: "AMD",
    headline: "AMD MI350 AI Accelerators Enter Mass Production",
    source: "AnandTech",
    summary: "Advanced Micro Devices confirmed its next-generation MI350 AI accelerators have entered mass production, targeting the data center AI training market.",
    timeAgo: "16h ago",
    url: "#",
  },
  {
    id: "9",
    ticker: "INTC",
    headline: "Intel Announces $10B Cost Reduction Plan and Leadership Restructure",
    source: "Bloomberg",
    summary: "Intel outlined a sweeping restructuring plan including workforce reductions and a renewed focus on its foundry business to regain competitiveness.",
    timeAgo: "18h ago",
    url: "#",
  },
]

const CATEGORIES = ["All", "Technology", "AI", "Earnings", "Markets"]

const NewsPage = () => {
  return (
    <div className="container py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-yellow-400 mb-1">
            <Newspaper className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-widest">Latest Updates</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-100">Market News</h1>
          <p className="text-gray-500 mt-1">{ALL_NEWS.length} articles today</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                cat === "All"
                  ? "bg-yellow-500 text-gray-900"
                  : "bg-gray-800 border border-gray-600 text-gray-400 hover:border-gray-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="watchlist-news">
        {ALL_NEWS.map((article) => (
          <NewsCard key={article.id} {...article} />
        ))}
      </div>
    </div>
  )
}

export default NewsPage
