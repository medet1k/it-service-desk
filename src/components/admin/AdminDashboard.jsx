import { useState } from 'react'
import StatsCards from './StatsCards'
import TicketsTable from './TicketsTable'
import ReportGenerator from './ReportGenerator'

export default function AdminDashboard() {
  const [tab, setTab] = useState('tickets')

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Панель системного администратора</h1>
          <p className="mt-1 text-sm text-slate-500">Обработка заявок и аналитика по всей компании</p>
        </div>
        <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('tickets')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'tickets' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Заявки
          </button>
          <button
            type="button"
            onClick={() => setTab('reports')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'reports' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Отчёты
          </button>
        </div>
      </div>

      {tab === 'tickets' ? (
        <div className="space-y-5">
          <StatsCards />
          <TicketsTable />
        </div>
      ) : (
        <ReportGenerator />
      )}
    </div>
  )
}
