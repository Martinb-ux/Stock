const SCORE = 72

const ZONES = [
  { label: "Extreme Fear", range: [0, 25], color: "text-red-500" },
  { label: "Fear", range: [25, 45], color: "text-orange-500" },
  { label: "Neutral", range: [45, 55], color: "text-yellow-400" },
  { label: "Greed", range: [55, 75], color: "text-teal-400" },
  { label: "Extreme Greed", range: [75, 100], color: "text-green-400" },
]

const HISTORY = [
  { label: "Yesterday", score: 68 },
  { label: "Last Week", score: 61 },
  { label: "Last Month", score: 55 },
]

function getZone(score: number) {
  return ZONES.find(({ range }) => score >= range[0] && score < range[1]) ?? ZONES[ZONES.length - 1]
}

function getArcColor(score: number): string {
  if (score >= 75) return "#4ade80"
  if (score >= 55) return "#2dd4bf"
  if (score >= 45) return "#facc15"
  if (score >= 25) return "#f97316"
  return "#ef4444"
}

const FearGreedIndex = () => {
  const zone = getZone(SCORE)
  const rotation = (SCORE / 100) * 180 - 90
  const arcColor = getArcColor(SCORE)

  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-gray-200">Fear & Greed Index</h2>

      {/* Gauge */}
      <div className="flex flex-col items-center py-2">
        <div className="relative w-48 h-24 overflow-hidden">
          <svg viewBox="0 0 200 100" className="w-full h-full">
            {/* Background arc */}
            <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="#374151" strokeWidth="16" strokeLinecap="round" />
            {/* Colored arc */}
            <path
              d="M 10 100 A 90 90 0 0 1 190 100"
              fill="none"
              stroke={arcColor}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={`${(SCORE / 100) * 283} 283`}
              opacity="0.9"
            />
            {/* Needle */}
            <g transform={`rotate(${rotation}, 100, 100)`}>
              <line x1="100" y1="100" x2="100" y2="20" stroke="#e5e7eb" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="100" cy="100" r="5" fill="#e5e7eb" />
            </g>
          </svg>
        </div>
        <p className="text-5xl font-bold text-gray-100 -mt-2">{SCORE}</p>
        <p className={`text-lg font-semibold mt-1 ${zone.color}`}>{zone.label}</p>
      </div>

      {/* History */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-700">
        {HISTORY.map((item) => {
          const histZone = getZone(item.score)
          return (
            <div key={item.label} className="text-center">
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className={`text-lg font-bold ${histZone.color}`}>{item.score}</p>
              <p className="text-xs text-gray-500">{histZone.label}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default FearGreedIndex
