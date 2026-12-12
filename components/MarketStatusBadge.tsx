const getMarketStatus = () => {
  const now = new Date()
  const day = now.getUTCDay()
  const hours = now.getUTCHours()
  const minutes = now.getUTCMinutes()
  const totalMinutes = hours * 60 + minutes

  // Market closed on weekends
  if (day === 0 || day === 6) return "closed"

  // NYSE: 9:30am–4:00pm ET = 13:30–20:00 UTC
  if (totalMinutes >= 810 && totalMinutes < 1200) return "open"
  if (totalMinutes >= 780 && totalMinutes < 810) return "pre"
  if (totalMinutes >= 1200 && totalMinutes < 1260) return "after"

  return "closed"
}

const STATUS_CONFIG = {
  open: { label: "Market Open", color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  pre: { label: "Pre-Market", color: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30" },
  after: { label: "After Hours", color: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
  closed: { label: "Market Closed", color: "bg-gray-500/15 text-gray-400 border-gray-500/30" },
}

const MarketStatusBadge = () => {
  const status = getMarketStatus()
  const { label, color } = STATUS_CONFIG[status]

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${color}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === "open" ? "bg-emerald-400 animate-pulse" : "bg-current opacity-60"}`} />
      {label}
    </span>
  )
}

export default MarketStatusBadge
