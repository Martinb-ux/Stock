"use client"

import { useState } from "react"
import StockCard from "@/components/StockCard"
import { Search } from "lucide-react"
import { ALL_STOCKS } from "@/lib/data"
import { useDebounce } from "@/lib/hooks"

const SearchPage = () => {
  const [query, setQuery] = useState("")
  const debouncedQuery = useDebounce(query, 200)

  const filtered = ALL_STOCKS.filter(
    (s) =>
      s.symbol.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(debouncedQuery.toLowerCase())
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
