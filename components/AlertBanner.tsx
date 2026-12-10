import { AlertTriangle, Info, CheckCircle, XCircle, X } from "lucide-react"
import { cn } from "@/lib/utils"

type AlertType = "info" | "warning" | "success" | "error"

interface AlertBannerProps {
  type?: AlertType
  message: string
  onDismiss?: () => void
  className?: string
}

const ALERT_STYLES: Record<AlertType, { container: string; icon: string; IconComponent: typeof Info }> = {
  info: { container: "bg-blue-600/10 border-blue-600/30 text-blue-400", icon: "text-blue-400", IconComponent: Info },
  warning: { container: "bg-yellow-400/10 border-yellow-400/30 text-yellow-400", icon: "text-yellow-400", IconComponent: AlertTriangle },
  success: { container: "bg-teal-400/10 border-teal-400/30 text-teal-400", icon: "text-teal-400", IconComponent: CheckCircle },
  error: { container: "bg-red-500/10 border-red-500/30 text-red-400", icon: "text-red-400", IconComponent: XCircle },
}

const AlertBanner = ({ type = "info", message, onDismiss, className }: AlertBannerProps) => {
  const { container, IconComponent } = ALERT_STYLES[type]

  return (
    <div className={cn("flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium", container, className)}>
      <IconComponent className="h-4 w-4 shrink-0" />
      <span className="flex-1">{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="shrink-0 opacity-70 hover:opacity-100 transition-opacity">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default AlertBanner
