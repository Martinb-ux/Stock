interface Segment {
  label: string
  value: number
  color: string
}

interface DonutChartProps {
  segments: Segment[]
  size?: number
  thickness?: number
}

const DonutChart = ({ segments, size = 120, thickness = 20 }: DonutChartProps) => {
  const total = segments.reduce((sum, s) => sum + s.value, 0)
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  const center = size / 2

  let offset = 0

  return (
    <div className="flex items-center gap-6">
      <svg width={size} height={size} className="-rotate-90">
        {segments.map((seg, i) => {
          const dash = (seg.value / total) * circumference
          const gap = circumference - dash
          const strokeDashoffset = -offset * (circumference / total) * (circumference / circumference)
          const el = (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={thickness}
              strokeDasharray={`${(seg.value / total) * circumference} ${circumference}`}
              strokeDashoffset={-offset * (circumference / total)}
              strokeLinecap="butt"
            />
          )
          offset += seg.value
          return el
        })}
      </svg>
      <div className="space-y-2">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: seg.color }} />
            <span className="text-xs text-gray-400">{seg.label}</span>
            <span className="text-xs font-semibold text-gray-200 ml-auto pl-4">
              {((seg.value / total) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DonutChart
