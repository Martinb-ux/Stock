"use client"

import { useState, useEffect, useCallback } from "react"
import type { Stock, WatchlistStock } from "@/lib/types"

export function useWatchlist(initial: WatchlistStock[] = []) {
  const [watchlist, setWatchlist] = useState<WatchlistStock[]>(initial)

  const add = useCallback((stock: WatchlistStock) => {
    setWatchlist((prev) =>
      prev.find((s) => s.symbol === stock.symbol) ? prev : [...prev, stock]
    )
  }, [])

  const remove = useCallback((symbol: string) => {
    setWatchlist((prev) => prev.filter((s) => s.symbol !== symbol))
  }, [])

  const isWatched = useCallback(
    (symbol: string) => watchlist.some((s) => s.symbol === symbol),
    [watchlist]
  )

  return { watchlist, add, remove, isWatched }
}

export function useSearch<T extends Stock>(items: T[], keys: (keyof T)[] = ["symbol", "name"] as (keyof T)[]) {
  const [query, setQuery] = useState("")

  const results = query.trim()
    ? items.filter((item) =>
        keys.some((key) =>
          String(item[key]).toLowerCase().includes(query.toLowerCase())
        )
      )
    : items

  return { query, setQuery, results }
}

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initial
    try {
      const stored = localStorage.getItem(key)
      return stored ? (JSON.parse(stored) as T) : initial
    } catch {
      return initial
    }
  })

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const updated = typeof next === "function" ? (next as (prev: T) => T)(prev) : next
        try {
          localStorage.setItem(key, JSON.stringify(updated))
        } catch {}
        return updated
      })
    },
    [key]
  )

  return [value, set] as const
}

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = useCallback(() => setValue((v) => !v), [])
  const setOn = useCallback(() => setValue(true), [])
  const setOff = useCallback(() => setValue(false), [])
  return { value, toggle, setOn, setOff }
}

export function useCounter(initial = 0, step = 1) {
  const [count, setCount] = useState(initial)
  const increment = useCallback(() => setCount((c) => c + step), [step])
  const decrement = useCallback(() => setCount((c) => c - step), [step])
  const reset = useCallback(() => setCount(initial), [initial])
  return { count, increment, decrement, reset }
}

export function useSortable<T>(items: T[], defaultKey: keyof T) {
  const [sortKey, setSortKey] = useState<keyof T>(defaultKey)
  const [direction, setDirection] = useState<"asc" | "desc">("desc")

  const sort = useCallback((key: keyof T) => {
    if (key === sortKey) {
      setDirection((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setDirection("desc")
    }
  }, [sortKey])

  const sorted = [...items].sort((a, b) => {
    const aVal = a[sortKey]
    const bVal = b[sortKey]
    if (typeof aVal === "number" && typeof bVal === "number") {
      return direction === "asc" ? aVal - bVal : bVal - aVal
    }
    return direction === "asc"
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal))
  })

  return { sorted, sortKey, direction, sort }
}
