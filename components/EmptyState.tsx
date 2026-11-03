import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import Link from "next/link"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

const EmptyState = ({ icon: Icon, title, description, actionLabel, actionHref, className }: EmptyStateProps) => {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center py-16 px-6", className)}>
      <div className="bg-gray-800 border border-gray-700 rounded-full p-5 mb-4">
        <Icon className="h-10 w-10 text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-300 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <button className="yellow-btn px-6 text-sm">
            {actionLabel}
          </button>
        </Link>
      )}
    </div>
  )
}

export default EmptyState
