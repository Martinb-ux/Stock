import { cn } from "@/lib/utils"

interface KeyValueItem {
  label: string
  value: React.ReactNode
}

interface KeyValueListProps {
  items: KeyValueItem[]
  className?: string
}

const KeyValueList = ({ items, className }: KeyValueListProps) => {
  return (
    <dl className={cn("space-y-0", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between py-2.5 border-b border-gray-700 last:border-0"
        >
          <dt className="text-sm text-gray-500">{item.label}</dt>
          <dd className="text-sm font-semibold text-gray-200">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default KeyValueList
