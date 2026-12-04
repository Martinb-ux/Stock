"use client"

import { useState } from "react"
import StockCard from "@/components/StockCard"
import { Search } from "lucide-react"

const MOCK_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc.", price: 213.49, change: 2.31, changePercent: 1.09, volume: "54.2M" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 131.38, change: -1.62, changePercent: -1.22, volume: "212.8M" },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 248.23, change: 5.74, changePercent: 2.37, volume: "88.1M" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 415.72, change: 1.18, changePercent: 0.28, volume: "19.6M" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price: 193.61, change: -0.89, changePercent: -0.46, volume: "31.4M" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 173.95, change: 3.02, changePercent: 1.77, volume: "22.7M" },
  { symbol: "META", name: "Meta Platforms, Inc.", price: 511.84, change: 7.23, changePercent: 1.43, volume: "15.3M" },
  { symbol: "NFLX", name: "Netflix, Inc.", price: 648.12, change: -4.11, changePercent: -0.63, volume: "4.1M" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 155.62, change: 2.88, changePercent: 1.89, volume: "43.7M" },
  { symbol: "INTC", name: "Intel Corporation", price: 31.14, change: -0.42, changePercent: -1.33, volume: "37.9M" },
  { symbol: "CRM", name: "Salesforce, Inc.", price: 272.33, change: 1.55, changePercent: 0.57, volume: "5.2M" },
  { symbol: "UBER", name: "Uber Technologies, Inc.", price: 71.48, change: 0.93, changePercent: 1.32, volume: "11.8M" },
]

const SearchPage = () => {
  const [query, setQuery] = useState("")

  const filtered = MOCK_STOCKS.filter(
    (s) =>
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="container py-8 space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-gray-100">Search Stocks</h1>
        <p className="text-gray-500">Find stocks by name or ticker symbol</p>
      </div>

      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by ticker or company name..."
          className="w-full h-12 pl-12 pr-4 bg-gray-800 border border-gray-600 rounded-xl text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-yellow-500 transition-colors"
        />
      </div>

      {query && (
        <p className="text-sm text-gray-500">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &quot;{query}&quot;
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((stock) => (
          <StockCard key={stock.symbol} {...stock} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <Search className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p className="text-lg font-medium">No stocks found</p>
          <p className="text-sm mt-1">Try a different ticker or company name</p>
        </div>
      )}
    </div>
  )
}

export default SearchPage
