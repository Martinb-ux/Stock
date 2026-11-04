import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

type IconButtonVariant = "default" | "ghost" | "danger" | "success"

interface IconButtonProps {
  icon: LucideIcon
  onClick?: () => void
  variant?: IconButtonVariant
  size?: "sm" | "md" | "lg"
  label?: string
  disabled?: boolean
  className?: string
}

const VARIANT_STYLES: Record<IconButtonVariant, string> = {
  default: "bg-gray-700 hover:bg-gray-600 text-gray-300 border border-gray-600",
  ghost: "bg-transparent hover:bg-gray-700 text-gray-400 hover:text-gray-200",
  danger: "bg-transparent hover:bg-red-500/15 text-gray-400 hover:text-red-400",
  success: "bg-transparent hover:bg-teal-400/15 text-gray-400 hover:text-teal-400",
}

const SIZE_STYLES = {
  sm: { button: "p-1.5", icon: "h-3.5 w-3.5" },
  md: { button: "p-2", icon: "h-4 w-4" },
  lg: { button: "p-2.5", icon: "h-5 w-5" },
}

const IconButton = ({
  icon: Icon,
  onClick,
  variant = "ghost",
  size = "md",
  label,
  disabled = false,
  className,
}: IconButtonProps) => {
  const { button, icon } = SIZE_STYLES[size]

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        "rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
        button,
        VARIANT_STYLES[variant],
        className
      )}
    >
      <Icon className={icon} />
    </button>
  )
}

export default IconButton
