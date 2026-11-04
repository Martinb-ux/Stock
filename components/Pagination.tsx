"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
  className?: string
}

const Pagination = ({ page, totalPages, onChange, className }: PaginationProps) => {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const visible = pages.filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="p-1.5 rounded-md text-gray-500 hover:text-gray-200 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {visible.map((p, i) => {
        const prev = visible[i - 1]
        return (
          <>
            {prev && p - prev > 1 && (
              <span key={`ellipsis-${p}`} className="text-xs text-gray-600 px-1">…</span>
            )}
            <button
              key={p}
              onClick={() => onChange(p)}
              className={cn(
                "h-7 w-7 rounded-md text-xs font-medium transition-colors",
                p === page
                  ? "bg-yellow-400/15 text-yellow-400 border border-yellow-500/30"
                  : "text-gray-500 hover:text-gray-200 hover:bg-gray-700"
              )}
            >
              {p}
            </button>
          </>
        )
      })}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="p-1.5 rounded-md text-gray-500 hover:text-gray-200 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}

export default Pagination
