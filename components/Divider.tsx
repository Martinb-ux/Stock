import { cn } from "@/lib/utils"

interface DividerProps {
  label?: string
  className?: string
}

const Divider = ({ label, className }: DividerProps) => {
  if (label) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div className="flex-1 h-px bg-gray-700" />
        <span className="text-xs text-gray-500 font-medium uppercase tracking-widest">{label}</span>
        <div className="flex-1 h-px bg-gray-700" />
      </div>
    )
  }

  return <div className={cn("h-px bg-gray-700 w-full", className)} />
}

export default Divider
