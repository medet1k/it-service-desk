import { useState } from 'react'
import NewTicketForm from './NewTicketForm'
import MyTickets from './MyTickets'
import { useApp } from '../../context/AppContext'

export default function EmployeePortal() {
  const { currentUser, tickets } = useApp()
  const [tab, setTab] = useState('new')

  const myOpenCount = tickets.filter(
    (t) => t.createdBy === currentUser.id && t.status !== 'closed' && t.status !== 'resolved',
  ).length

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">
          Здравствуйте, {currentUser.name.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {currentUser.department} · {currentUser.email}
        </p>
      </div>

      <div className="mb-6 flex gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:inline-flex">
        <button
          type="button"
          onClick={() => setTab('new')}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors sm:flex-none ${
            tab === 'new' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Новая заявка
        </button>
        <button
          type="button"
          onClick={() => setTab('mine')}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors sm:flex-none ${
            tab === 'mine' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Мои заявки
          {myOpenCount > 0 && (
            <span className="ml-1.5 rounded-full bg-white/20 px-1.5 py-0.5 text-xs">
              {myOpenCount}
            </span>
          )}
        </button>
      </div>

      {tab === 'new' ? <NewTicketForm onCreated={() => setTab('mine')} /> : <MyTickets />}
    </div>
  )
}
