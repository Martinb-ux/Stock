import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

const SIZE_STYLES = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-3",
}

const LoadingSpinner = ({ size = "md", className }: LoadingSpinnerProps) => {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div
        className={cn(
          "rounded-full border-gray-700 border-t-yellow-400 animate-spin",
          SIZE_STYLES[size]
        )}
      />
    </div>
  )
}

export const FullPageSpinner = () => (
  <div className="min-h-screen bg-gray-900 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-gray-500">Loading...</p>
    </div>
  </div>
)

export default LoadingSpinner
