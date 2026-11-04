import { cn } from "@/lib/utils"

interface AvatarProps {
  name: string
  size?: "sm" | "md" | "lg"
  className?: string
}

const SIZE_STYLES = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-12 w-12 text-base",
}

const COLORS = [
  "bg-yellow-500/20 text-yellow-400",
  "bg-emerald-500/20 text-emerald-400",
  "bg-blue-500/20 text-blue-400",
  "bg-purple-500/20 text-purple-400",
  "bg-pink-500/20 text-pink-400",
]

const Avatar = ({ name, size = "md", className }: AvatarProps) => {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
  const colorIndex = name.charCodeAt(0) % COLORS.length

  return (
    <div className={cn("rounded-full flex items-center justify-center font-semibold flex-shrink-0", SIZE_STYLES[size], COLORS[colorIndex], className)}>
      {initials}
    </div>
  )
}

export default Avatar
