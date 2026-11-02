import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatChange(change: number): string {
  const sign = change >= 0 ? "+" : ""
  return `${sign}${change.toFixed(2)}`
}

export function formatChangePercent(changePercent: number): string {
  const sign = changePercent >= 0 ? "+" : ""
  return `${sign}${changePercent.toFixed(2)}%`
}

export function formatMarketCap(value: string): string {
  return value
}

export function formatVolume(volume: string): string {
  return volume
}

export function isPositiveChange(change: number): boolean {
  return change >= 0
}

export function changeColor(change: number): string {
  return change >= 0 ? "text-teal-400" : "text-red-500"
}

export function changeBgColor(change: number): string {
  return change >= 0 ? "bg-teal-400/10" : "bg-red-500/10"
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return `${seconds}s ago`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
