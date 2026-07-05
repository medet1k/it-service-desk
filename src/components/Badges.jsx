import { priorityInfo, statusInfo, categoryLabel } from '../data/mockData'

export function StatusBadge({ value }) {
  const s = statusInfo(value)
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset whitespace-nowrap ${s.color}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

export function PriorityBadge({ value }) {
  const p = priorityInfo(value)
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset whitespace-nowrap ${p.color}`}>
      {p.label}
    </span>
  )
}

export function CategoryPill({ value }) {
  return (
    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 whitespace-nowrap">
      {categoryLabel(value)}
    </span>
  )
}
