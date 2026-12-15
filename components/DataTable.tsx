import { cn } from "@/lib/utils"

interface Column<T> {
  key: keyof T
  label: string
  align?: "left" | "right" | "center"
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  className?: string
}

const ALIGN = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
}

function DataTable<T extends { [key: string]: unknown }>({ columns, rows, className }: DataTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-700">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={cn("pb-2 text-xs font-medium text-gray-500", ALIGN[col.align ?? "left"])}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-gray-700/50 last:border-0 hover:bg-gray-700/30 transition-colors">
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className={cn("py-3 text-gray-300", ALIGN[col.align ?? "left"])}
                >
                  {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
