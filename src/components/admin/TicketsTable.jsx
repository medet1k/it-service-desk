import { useMemo, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES, PRIORITIES, STATUSES, userById } from '../../data/mockData'
import { StatusBadge, PriorityBadge, CategoryPill } from '../Badges'
import { formatDateTime } from '../../utils/format'
import TicketDetailModal from './TicketDetailModal'

const EMPTY_FILTERS = { status: 'all', priority: 'all', category: 'all', from: '', to: '', search: '' }

export default function TicketsTable() {
  const { tickets } = useApp()
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [selectedId, setSelectedId] = useState(null)

  function setFilter(key, value) {
    setFilters((f) => ({ ...f, [key]: value }))
  }

  const filtered = useMemo(() => {
    return tickets
      .filter((t) => filters.status === 'all' || t.status === filters.status)
      .filter((t) => filters.priority === 'all' || t.priority === filters.priority)
      .filter((t) => filters.category === 'all' || t.category === filters.category)
      .filter((t) => !filters.from || t.createdAt.slice(0, 10) >= filters.from)
      .filter((t) => !filters.to || t.createdAt.slice(0, 10) <= filters.to)
      .filter((t) => {
        if (!filters.search.trim()) return true
        const q = filters.search.trim().toLowerCase()
        const author = userById(t.createdBy)
        return (
          t.subject.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q) ||
          author?.name.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [tickets, filters])

  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? null

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <input
          type="text"
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
          placeholder="Поиск по теме, номеру или сотруднику..."
          className="min-w-[200px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
        <select
          value={filters.status}
          onChange={(e) => setFilter('status', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 outline-none focus:border-indigo-500"
        >
          <option value="all">Все статусы</option>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <select
          value={filters.priority}
          onChange={(e) => setFilter('priority', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 outline-none focus:border-indigo-500"
        >
          <option value="all">Все приоритеты</option>
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        <select
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 outline-none focus:border-indigo-500"
        >
          <option value="all">Все категории</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={filters.from}
          onChange={(e) => setFilter('from', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 outline-none focus:border-indigo-500"
        />
        <input
          type="date"
          value={filters.to}
          onChange={(e) => setFilter('to', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 outline-none focus:border-indigo-500"
        />
        {JSON.stringify(filters) !== JSON.stringify(EMPTY_FILTERS) && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
          >
            Сбросить фильтры
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">№</th>
                <th className="px-4 py-3 font-medium">Тема</th>
                <th className="px-4 py-3 font-medium">Сотрудник</th>
                <th className="px-4 py-3 font-medium">Категория</th>
                <th className="px-4 py-3 font-medium">Приоритет</th>
                <th className="px-4 py-3 font-medium">Статус</th>
                <th className="px-4 py-3 font-medium">Создана</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((t) => {
                const author = userById(t.createdBy)
                return (
                  <tr
                    key={t.id}
                    onClick={() => setSelectedId(t.id)}
                    className="cursor-pointer hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-400">{t.id}</td>
                    <td className="max-w-xs truncate px-4 py-3 font-medium text-slate-800">{t.subject}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                      {author?.name}
                      <span className="block text-xs text-slate-400">{author?.department}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <CategoryPill value={t.category} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <PriorityBadge value={t.priority} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge value={t.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{formatDateTime(t.createdAt)}</td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                    Заявок по заданным фильтрам не найдено.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-400">Показано {filtered.length} из {tickets.length} заявок</p>

      {selectedTicket && (
        <TicketDetailModal ticket={selectedTicket} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}
