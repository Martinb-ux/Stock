import ProgressBar from "@/components/ProgressBar"

interface WeekRangeProps {
  low: number
  high: number
  current: number
}

const WeekRange = ({ low, high, current }: WeekRangeProps) => {
  const position = ((current - low) / (high - low)) * 100

  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-5 space-y-4">
      <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">52-Week Range</h3>
      <ProgressBar value={position} color="yellow" size="md" />
      <div className="flex items-center justify-between text-sm">
        <div>
          <p className="text-xs text-gray-500 mb-0.5">52W Low</p>
          <p className="font-semibold text-red-400">${low.toFixed(2)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-0.5">Current</p>
          <p className="font-semibold text-gray-100">${current.toFixed(2)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 mb-0.5">52W High</p>
          <p className="font-semibold text-teal-400">${high.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}

export default WeekRange
