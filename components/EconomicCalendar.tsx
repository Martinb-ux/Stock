import { Calendar, AlertCircle } from "lucide-react"

const EVENTS = [
  { date: "Dec 11", time: "8:30 AM", event: "CPI Inflation Report", impact: "high", forecast: "2.7%", previous: "2.6%" },
  { date: "Dec 11", time: "2:00 PM", event: "FOMC Meeting Minutes", impact: "high", forecast: "—", previous: "—" },
  { date: "Dec 12", time: "8:30 AM", event: "PPI Producer Price Index", impact: "medium", forecast: "0.2%", previous: "0.2%" },
  { date: "Dec 13", time: "8:30 AM", event: "Retail Sales MoM", impact: "medium", forecast: "0.5%", previous: "0.4%" },
  { date: "Dec 18", time: "2:00 PM", event: "Fed Interest Rate Decision", impact: "high", forecast: "4.25%", previous: "4.50%" },
  { date: "Dec 19", time: "8:30 AM", event: "GDP Growth Rate QoQ", impact: "medium", forecast: "2.8%", previous: "2.8%" },
  { date: "Dec 20", time: "10:00 AM", event: "Consumer Sentiment", impact: "low", forecast: "74.0", previous: "71.8" },
]

const IMPACT_STYLES: Record<string, string> = {
  high: "bg-red-500/20 text-red-400 border border-red-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  low: "bg-teal-400/20 text-teal-400 border border-teal-400/30",
}

const EconomicCalendar = () => {
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Calendar className="h-5 w-5 text-yellow-400" />
        <h2 className="text-lg font-semibold text-gray-200">Economic Calendar</h2>
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><AlertCircle className="h-3 w-3 text-red-400" /> High</span>
        <span className="flex items-center gap-1.5"><AlertCircle className="h-3 w-3 text-yellow-400" /> Medium</span>
        <span className="flex items-center gap-1.5"><AlertCircle className="h-3 w-3 text-teal-400" /> Low</span>
      </div>

      <div className="space-y-1">
        {EVENTS.map((event, i) => (
          <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-700 last:border-0">
            <div className="text-right shrink-0 w-14">
              <p className="text-xs font-semibold text-gray-300">{event.date}</p>
              <p className="text-xs text-gray-500">{event.time}</p>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-200 truncate">{event.event}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500">Forecast: <span className="text-gray-300">{event.forecast}</span></span>
                <span className="text-gray-600">·</span>
                <span className="text-xs text-gray-500">Prev: <span className="text-gray-300">{event.previous}</span></span>
              </div>
            </div>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded shrink-0 ${IMPACT_STYLES[event.impact]}`}>
              {event.impact}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EconomicCalendar
