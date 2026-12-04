"use client"

import { useState } from "react"
import Link from "next/link"
import { Star, Trash2, TrendingUp, TrendingDown, Bell, Plus } from "lucide-react"

interface WatchlistStock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  marketCap: string
  volume: string
}

const INITIAL_WATCHLIST: WatchlistStock[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, marketCap: "$3.28T", volume: "54.2M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, marketCap: "$3.21T", volume: "212.8M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, marketCap: "$793.4B", volume: "88.1M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, marketCap: "$3.09T", volume: "19.6M" },
]

const WatchlistPage = () => {
  const [watchlist, setWatchlist] = useState<WatchlistStock[]>(INITIAL_WATCHLIST)

  const removeStock = (symbol: string) => {
    setWatchlist((prev) => prev.filter((s) => s.symbol !== symbol))
  }

  if (watchlist.length === 0) {
    return (
      <div className="container flex watchlist-empty-container">
        <div className="watchlist-empty">
          <Star className="watchlist-star" />
          <h2 className="empty-title">Your watchlist is empty</h2>
          <p className="empty-description">
            Start tracking stocks you care about. Search for a company and add it to your watchlist.
          </p>
          <Link href="/search">
            <button className="yellow-btn px-6">
              <span className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Find Stocks
              </span>
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-100">Watchlist</h1>
          <p className="text-gray-500 mt-1">{watchlist.length} stock{watchlist.length !== 1 ? "s" : ""} tracked</p>
        </div>
        <Link href="/search">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold text-sm transition-colors">
            <Plus className="h-4 w-4" />
            Add Stock
          </button>
        </Link>
      </div>

      <div className="watchlist-container">
        <div className="watchlist">
          <div className="watchlist-table rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="table-header-row">
                  <th className="table-header text-left py-3 pl-4 text-sm font-medium">Symbol</th>
                  <th className="table-header text-right py-3 px-4 text-sm font-medium">Price</th>
                  <th className="table-header text-right py-3 px-4 text-sm font-medium">Change</th>
                  <th className="table-header text-right py-3 px-4 text-sm font-medium hidden sm:table-cell">Market Cap</th>
                  <th className="table-header text-right py-3 px-4 text-sm font-medium hidden md:table-cell">Volume</th>
                  <th className="table-header py-3 px-4 text-sm font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {watchlist.map((stock) => {
                  const isPositive = stock.change >= 0
                  return (
                    <tr key={stock.symbol} className="table-row">
                      <td className="py-4 pl-4">
                        <Link href={`/stock/${stock.symbol}`} className="hover:text-yellow-400">
                          <span className="font-mono font-bold text-yellow-400 text-sm">{stock.symbol}</span>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{stock.name}</p>
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="font-semibold text-gray-100">${stock.price.toFixed(2)}</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className={`flex items-center justify-end gap-1 text-sm font-medium ${isPositive ? "text-teal-400" : "text-red-500"}`}>
                          {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                          {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right text-gray-400 text-sm hidden sm:table-cell">{stock.marketCap}</td>
                      <td className="py-4 px-4 text-right text-gray-400 text-sm hidden md:table-cell">{stock.volume}</td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => removeStock(stock.symbol)}
                          className="watchlist-icon-btn p-1 rounded hover:bg-red-500/10 transition-colors"
                          title="Remove from watchlist"
                        >
                          <Trash2 className="trash-icon" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="watchlist-alerts">
          <div className="flex items-center justify-between w-full">
            <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
              <Bell className="h-5 w-5 text-yellow-400" />
              Price Alerts
            </h2>
            <button className="add-alert">
              <Plus className="h-3.5 w-3.5" />
              New Alert
            </button>
          </div>
          <div className="alert-list">
            <div className="alert-empty">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No alerts set</p>
              <p className="text-xs mt-1 opacity-60">Get notified when a stock hits your target price</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WatchlistPage
