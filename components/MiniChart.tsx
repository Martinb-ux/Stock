interface MiniChartProps {
  data: number[]
  positive?: boolean
  width?: number
  height?: number
}

const MiniChart = ({ data, positive = true, width = 80, height = 32 }: MiniChartProps) => {
  if (data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((val - min) / range) * height
    return `${x},${y}`
  })

  const pathD = `M ${points.join(" L ")}`
  const color = positive ? "#2dd4bf" : "#ef4444"

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  )
}

export default MiniChart
