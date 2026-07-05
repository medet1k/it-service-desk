import { useMemo, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { StatusBadge, PriorityBadge, CategoryPill } from '../Badges'
import { formatDateTime } from '../../utils/format'

function TicketRow({ ticket }) {
  const { currentUser, addComment } = useApp()
  const [open, setOpen] = useState(false)
  const [reply, setReply] = useState('')
  const lastComment = ticket.comments[ticket.comments.length - 1]

  function submitReply(e) {
    e.preventDefault()
    if (!reply.trim()) return
    addComment(ticket.id, reply.trim(), currentUser)
    setReply('')
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:gap-4 sm:p-5"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400">{ticket.id}</span>
            <StatusBadge value={ticket.status} />
            <PriorityBadge value={ticket.priority} />
            <CategoryPill value={ticket.category} />
          </div>
          <p className="mt-1.5 truncate text-sm font-semibold text-slate-900">{ticket.subject}</p>
          <p className="mt-0.5 text-xs text-slate-400">Создана {formatDateTime(ticket.createdAt)}</p>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.293l3.71-4.06a.75.75 0 1 1 1.08 1.04l-4.25 4.65a.75.75 0 0 1-1.08 0l-4.25-4.65a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
        </svg>
      </button>

      {!open && lastComment && (
        <div className="mx-4 mb-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 sm:mx-5">
          <span className="font-medium text-slate-600">Последний ответ IT: </span>
          {lastComment.text}
        </div>
      )}

      {open && (
        <div className="space-y-4 border-t border-slate-100 p-4 sm:p-5">
          <p className="text-sm text-slate-600">{ticket.description}</p>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
              Переписка и решение
            </p>
            {ticket.comments.length === 0 ? (
              <p className="rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-400">
                Пока нет ответов от IT-отдела.
              </p>
            ) : (
              <ul className="space-y-2">
                {ticket.comments.map((c) => (
                  <li key={c.id} className="rounded-lg bg-slate-50 px-3 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-700">{c.author}</span>
                      <span className="text-xs text-slate-400">{formatDateTime(c.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{c.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <form onSubmit={submitReply} className="flex items-end gap-2">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Написать уточнение системному администратору..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              Отправить
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default function MyTickets() {
  const { tickets, currentUser } = useApp()
  const [statusFilter, setStatusFilter] = useState('all')

  const myTickets = useMemo(
    () =>
      tickets
        .filter((t) => t.createdBy === currentUser.id)
        .filter((t) => statusFilter === 'all' || t.status === statusFilter)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [tickets, currentUser, statusFilter],
  )

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Мои заявки</h2>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-600 outline-none focus:border-indigo-500"
        >
          <option value="all">Все статусы</option>
          <option value="new">Новая</option>
          <option value="in_progress">В работе</option>
          <option value="waiting">Ожидает уточнения</option>
          <option value="resolved">Решена</option>
          <option value="closed">Закрыта</option>
        </select>
      </div>

      {myTickets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400">
          Заявок не найдено.
        </div>
      ) : (
        <div className="space-y-3">
          {myTickets.map((t) => (
            <TicketRow key={t.id} ticket={t} />
          ))}
        </div>
      )}
    </div>
  )
}
