import { useMemo } from 'react'
import { useApp } from '../../context/AppContext'

function Card({ label, value, accent }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`mt-1.5 text-2xl font-semibold ${accent ?? 'text-slate-900'}`}>{value}</p>
    </div>
  )
}

export default function StatsCards() {
  const { tickets } = useApp()

  const stats = useMemo(() => {
    const total = tickets.length
    const newCount = tickets.filter((t) => t.status === 'new').length
    const inProgress = tickets.filter((t) => t.status === 'in_progress').length
    const waiting = tickets.filter((t) => t.status === 'waiting').length
    const doneCount = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length
    const criticalOpen = tickets.filter(
      (t) => t.priority === 'critical' && t.status !== 'resolved' && t.status !== 'closed',
    ).length
    return { total, newCount, inProgress, waiting, doneCount, criticalOpen }
  }, [tickets])

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <Card label="Всего заявок" value={stats.total} />
      <Card label="Новые" value={stats.newCount} accent="text-sky-600" />
      <Card label="В работе" value={stats.inProgress} accent="text-amber-600" />
      <Card label="Ожидают уточнения" value={stats.waiting} accent="text-purple-600" />
      <Card label="Решено/закрыто" value={stats.doneCount} accent="text-emerald-600" />
      <Card label="Критических (открытых)" value={stats.criticalOpen} accent="text-red-600" />
    </div>
  )
}
