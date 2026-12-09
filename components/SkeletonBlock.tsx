import { cn } from "@/lib/utils"

interface SkeletonBlockProps {
  className?: string
  rounded?: "sm" | "md" | "lg" | "full"
}

const ROUNDED_STYLES = {
  sm: "rounded",
  md: "rounded-lg",
  lg: "rounded-xl",
  full: "rounded-full",
}

const SkeletonBlock = ({ className, rounded = "md" }: SkeletonBlockProps) => {
  return (
    <div
      className={cn(
        "bg-gray-700 animate-pulse",
        ROUNDED_STYLES[rounded],
        className
      )}
    />
  )
}

export const NewsSkeleton = () => (
  <div className="news-item space-y-3">
    <SkeletonBlock className="h-5 w-16" rounded="sm" />
    <SkeletonBlock className="h-5 w-full" />
    <SkeletonBlock className="h-4 w-3/4" />
    <SkeletonBlock className="h-3 w-24" rounded="sm" />
    <SkeletonBlock className="h-4 w-full" />
    <SkeletonBlock className="h-4 w-5/6" />
  </div>
)

export const WatchlistRowSkeleton = () => (
  <div className="flex items-center justify-between py-4 px-4 border-b border-gray-700">
    <div className="space-y-1.5">
      <SkeletonBlock className="h-4 w-12" rounded="sm" />
      <SkeletonBlock className="h-3 w-28" rounded="sm" />
    </div>
    <SkeletonBlock className="h-5 w-20" />
    <SkeletonBlock className="h-5 w-16" />
    <SkeletonBlock className="h-4 w-14 hidden sm:block" />
    <SkeletonBlock className="h-4 w-14 hidden md:block" />
    <SkeletonBlock className="h-6 w-6" rounded="full" />
  </div>
)

export default SkeletonBlock
