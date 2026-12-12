import { cn } from "@/lib/utils"

interface VolumeBarProps {
  volume: number
  avgVolume: number
  className?: string
}

const VolumeBar = ({ volume, avgVolume, className }: VolumeBarProps) => {
  const ratio = Math.min(volume / avgVolume, 2)
  const percent = (ratio / 2) * 100
  const isHigh = volume > avgVolume

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex justify-between text-xs text-gray-500">
        <span>Volume</span>
        <span className={isHigh ? "text-yellow-400" : "text-gray-400"}>
          {isHigh ? "Above avg" : "Below avg"}
        </span>
      </div>
      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", isHigh ? "bg-yellow-400" : "bg-gray-500")}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>0</span>
        <span>2x avg</span>
      </div>
    </div>
  )
}

export default VolumeBar
