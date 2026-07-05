import { useMemo, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES, PRIORITIES, STATUSES, categoryLabel, priorityInfo, statusInfo, userById } from '../../data/mockData'
import { StatusBadge, PriorityBadge, CategoryPill } from '../Badges'
import { currentMonthValue, formatDate, formatDateTime, formatDurationHours, monthLabel } from '../../utils/format'
import { exportCSV, exportExcel } from '../../utils/export'

export default function ReportGenerator() {
  const { tickets } = useApp()
  const [month, setMonth] = useState(currentMonthValue())

  const report = useMemo(() => {
    const createdInMonth = tickets.filter((t) => t.createdAt.slice(0, 7) === month)
    const resolvedInMonth = tickets.filter((t) => t.resolvedAt && t.resolvedAt.slice(0, 7) === month)

    const resolutionTimes = resolvedInMonth.map((t) => new Date(t.resolvedAt) - new Date(t.createdAt))
    const avgResolutionMs = resolutionTimes.length
      ? resolutionTimes.reduce((a, b) => a + b, 0) / resolutionTimes.length
      : null

    const byCategory = CATEGORIES.map((c) => ({
      ...c,
      count: createdInMonth.filter((t) => t.category === c.value).length,
    }))
    const byPriority = PRIORITIES.map((p) => ({
      ...p,
      count: createdInMonth.filter((t) => t.priority === p.value).length,
    }))
    const byStatus = STATUSES.map((s) => ({
      ...s,
      count: createdInMonth.filter((t) => t.status === s.value).length,
    }))

    return {
      createdInMonth: createdInMonth.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
      resolvedInMonth,
      avgResolutionMs,
      byCategory,
      byPriority,
      byStatus,
    }
  }, [tickets, month])

  function buildRows() {
    return report.createdInMonth.map((t) => {
      const author = userById(t.createdBy)
      return [
        t.id,
        t.subject,
        author?.name ?? '',
        author?.department ?? '',
        categoryLabel(t.category),
        priorityInfo(t.priority).label,
        statusInfo(t.status).label,
        formatDateTime(t.createdAt),
        t.resolvedAt ? formatDateTime(t.resolvedAt) : '',
      ]
    })
  }

  const headers = ['Номер', 'Тема', 'Сотрудник', 'Отдел', 'Категория', 'Приоритет', 'Статус', 'Создана', 'Решена']

  function handleExportCSV() {
    exportCSV(`otchet_${month}.csv`, headers, buildRows())
  }

  function handleExportExcel() {
    const summaryRows = [
      ['Период отчёта', monthLabel(month)],
      ['Всего заявок создано', String(report.createdInMonth.length)],
      ['Решено/закрыто за месяц', String(report.resolvedInMonth.length)],
      ['Среднее время решения', report.avgResolutionMs != null ? formatDurationHours(report.avgResolutionMs) : '—'],
    ]
    exportExcel(`otchet_${month}.xls`, `Отчёт за ${monthLabel(month)}`, summaryRows, headers, buildRows())
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Период отчёта</label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <p className="mt-1 text-xs capitalize text-slate-400">{monthLabel(month)}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Скачать CSV
          </button>
          <button
            type="button"
            onClick={handleExportExcel}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Скачать Excel (.xls)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Создано заявок</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900">{report.createdInMonth.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Решено за месяц</p>
          <p className="mt-1.5 text-2xl font-semibold text-emerald-600">{report.resolvedInMonth.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Среднее время решения</p>
          <p className="mt-1.5 text-2xl font-semibold text-indigo-600">
            {report.avgResolutionMs != null ? formatDurationHours(report.avgResolutionMs) : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Открыто на конец периода</p>
          <p className="mt-1.5 text-2xl font-semibold text-amber-600">
            {report.createdInMonth.filter((t) => t.status !== 'resolved' && t.status !== 'closed').length}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-sm font-semibold text-slate-700">По категориям</p>
          <ul className="space-y-2">
            {report.byCategory.map((c) => (
              <li key={c.value} className="flex items-center justify-between text-sm">
                <CategoryPill value={c.value} />
                <span className="font-medium text-slate-600">{c.count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-sm font-semibold text-slate-700">По приоритету</p>
          <ul className="space-y-2">
            {report.byPriority.map((p) => (
              <li key={p.value} className="flex items-center justify-between text-sm">
                <PriorityBadge value={p.value} />
                <span className="font-medium text-slate-600">{p.count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-3 text-sm font-semibold text-slate-700">По статусу</p>
          <ul className="space-y-2">
            {report.byStatus.map((s) => (
              <li key={s.value} className="flex items-center justify-between text-sm">
                <StatusBadge value={s.value} />
                <span className="font-medium text-slate-600">{s.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <p className="border-b border-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
          Заявки за {monthLabel(month)}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-2.5 font-medium">№</th>
                <th className="px-4 py-2.5 font-medium">Тема</th>
                <th className="px-4 py-2.5 font-medium">Сотрудник</th>
                <th className="px-4 py-2.5 font-medium">Статус</th>
                <th className="px-4 py-2.5 font-medium">Создана</th>
                <th className="px-4 py-2.5 font-medium">Решена</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.createdInMonth.map((t) => (
                <tr key={t.id}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-slate-400">{t.id}</td>
                  <td className="max-w-xs truncate px-4 py-2.5 text-slate-800">{t.subject}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-slate-600">{userById(t.createdBy)?.name}</td>
                  <td className="whitespace-nowrap px-4 py-2.5">
                    <StatusBadge value={t.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-slate-500">{formatDate(t.createdAt)}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-slate-500">
                    {t.resolvedAt ? formatDate(t.resolvedAt) : '—'}
                  </td>
                </tr>
              ))}
              {report.createdInMonth.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                    За выбранный месяц заявок не создавалось.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
