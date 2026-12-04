const StockSkeleton = () => {
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-5 animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="space-y-2">
          <div className="h-5 w-12 bg-gray-700 rounded" />
          <div className="h-3 w-28 bg-gray-700 rounded" />
        </div>
        <div className="h-6 w-16 bg-gray-700 rounded" />
      </div>
      <div className="flex items-end justify-between mt-4">
        <div className="space-y-2">
          <div className="h-7 w-24 bg-gray-700 rounded" />
          <div className="h-3 w-14 bg-gray-700 rounded" />
        </div>
        <div className="h-3 w-16 bg-gray-700 rounded" />
      </div>
    </div>
  )
}

export const StockGridSkeleton = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <StockSkeleton key={i} />
      ))}
    </div>
  )
}

export default StockSkeleton
