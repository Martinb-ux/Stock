import { cn } from "@/lib/utils"

interface NotificationDotProps {
  count?: number
  show?: boolean
  className?: string
}

const NotificationDot = ({ count, show = true, className }: NotificationDotProps) => {
  if (!show) return null

  return (
    <span
      className={cn(
        "absolute -top-1 -right-1 flex items-center justify-center rounded-full bg-red-500 text-white font-bold leading-none",
        count !== undefined ? "min-w-[16px] h-4 text-[10px] px-1" : "h-2 w-2",
        className
      )}
    >
      {count !== undefined && (count > 99 ? "99+" : count)}
    </span>
  )
}

export default NotificationDot
