import { cn } from "@/lib/utils"

interface PriceTagProps {
  price: number
  currency?: string
  size?: "sm" | "md" | "lg"
  className?: string
}

const SIZE_STYLES = {
  sm: "text-sm font-medium",
  md: "text-base font-semibold",
  lg: "text-2xl font-bold",
}

const PriceTag = ({ price, currency = "$", size = "md", className }: PriceTagProps) => {
  return (
    <span className={cn("text-gray-100 tabular-nums", SIZE_STYLES[size], className)}>
      {currency}{price.toFixed(2)}
    </span>
  )
}

export default PriceTag
