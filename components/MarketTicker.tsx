const TICKER_ITEMS = [
  { symbol: "AAPL", price: 213.49, changePercent: 1.09 },
  { symbol: "NVDA", price: 131.38, changePercent: -1.22 },
  { symbol: "TSLA", price: 248.23, changePercent: 2.37 },
  { symbol: "MSFT", price: 415.72, changePercent: 0.28 },
  { symbol: "AMZN", price: 193.61, changePercent: -0.46 },
  { symbol: "GOOGL", price: 173.95, changePercent: 1.77 },
  { symbol: "META", price: 511.84, changePercent: 4.21 },
  { symbol: "NFLX", price: 648.12, changePercent: -0.63 },
  { symbol: "AMD", price: 155.62, changePercent: 1.89 },
  { symbol: "INTC", price: 31.14, changePercent: -1.33 },
  { symbol: "CRM", price: 272.33, changePercent: 0.57 },
  { symbol: "UBER", price: 71.48, changePercent: 1.32 },
]

const TickerItem = ({ symbol, price, changePercent }: { symbol: string; price: number; changePercent: number }) => {
  const isPositive = changePercent >= 0
  return (
    <span className="flex items-center gap-2 px-6 shrink-0">
      <span className="text-xs font-mono font-bold text-yellow-400">{symbol}</span>
      <span className="text-xs text-gray-300">${price.toFixed(2)}</span>
      <span className={`text-xs font-semibold ${isPositive ? "text-teal-400" : "text-red-500"}`}>
        {isPositive ? "+" : ""}{changePercent.toFixed(2)}%
      </span>
      <span className="text-gray-600">·</span>
    </span>
  )
}

const MarketTicker = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="w-full bg-gray-800 border-b border-gray-700 overflow-hidden py-2">
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker 30s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="ticker-track">
        {items.map((item, i) => (
          <TickerItem key={`${item.symbol}-${i}`} {...item} />
        ))}
      </div>
    </div>
  )
}

export default MarketTicker
