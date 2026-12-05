import { StockGridSkeleton } from "@/components/StockSkeleton"

const Loading = () => {
  return (
    <div className="container py-8 space-y-10">
      {/* Market Bar Skeleton */}
      <div className="flex flex-wrap gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-11 w-52 bg-gray-800 border border-gray-600 rounded-lg animate-pulse" />
        ))}
      </div>

      {/* Hero Skeleton */}
      <div className="space-y-3">
        <div className="h-4 w-36 bg-gray-800 rounded animate-pulse" />
        <div className="h-9 w-64 bg-gray-800 rounded animate-pulse" />
        <div className="h-4 w-80 bg-gray-800 rounded animate-pulse" />
      </div>

      {/* Stock Grid Skeleton */}
      <div className="space-y-5">
        <div className="h-6 w-32 bg-gray-800 rounded animate-pulse" />
        <StockGridSkeleton count={6} />
      </div>

      {/* Two column skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-72 bg-gray-800 border border-gray-600 rounded-xl animate-pulse" />
        <div className="h-72 bg-gray-800 border border-gray-600 rounded-xl animate-pulse" />
      </div>
    </div>
  )
}

export default Loading
