"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface CountdownProps {
  targetDate: string
  label?: string
  className?: string
}

const Countdown = ({ targetDate, label, className }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate).getTime() - Date.now()
      if (diff <= 0) return setTimeLeft({ hours: 0, minutes: 0, seconds: 0 })
      setTimeLeft({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      {label && <p className="text-xs text-gray-500">{label}</p>}
      <div className="flex items-center gap-1 font-mono text-sm font-semibold text-gray-200">
        <span>{pad(timeLeft.hours)}</span>
        <span className="text-gray-600">:</span>
        <span>{pad(timeLeft.minutes)}</span>
        <span className="text-gray-600">:</span>
        <span>{pad(timeLeft.seconds)}</span>
      </div>
    </div>
  )
}

export default Countdown
