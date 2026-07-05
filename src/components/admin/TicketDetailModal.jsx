import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { STATUSES, categoryLabel, userById } from '../../data/mockData'
import { StatusBadge, PriorityBadge } from '../Badges'
import { formatDateTime } from '../../utils/format'

export default function TicketDetailModal({ ticket, onClose }) {
  const { currentUser, updateTicketStatus, addComment } = useApp()
  const [comment, setComment] = useState('')
  const author = userById(ticket.createdBy)

  function submitComment(e) {
    e.preventDefault()
    if (!comment.trim()) return
    addComment(ticket.id, comment.trim(), currentUser)
    setComment('')
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <p className="font-mono text-xs text-slate-400">{ticket.id}</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">{ticket.subject}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <StatusBadge value={ticket.status} />
              <PriorityBadge value={ticket.priority} />
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                {categoryLabel(ticket.category)}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-400">Сотрудник</p>
              <p className="font-medium text-slate-700">{author?.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Отдел</p>
              <p className="font-medium text-slate-700">{author?.department}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Создана</p>
              <p className="font-medium text-slate-700">{formatDateTime(ticket.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Обновлена</p>
              <p className="font-medium text-slate-700">{formatDateTime(ticket.updatedAt)}</p>
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">Описание</p>
            <p className="text-sm text-slate-600">{ticket.description}</p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-400">
              Статус заявки
            </label>
            <select
              value={ticket.status}
              onChange={(e) => updateTicketStatus(ticket.id, e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
              Комментарии и решение
            </p>
            {ticket.comments.length === 0 ? (
              <p className="rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-400">Комментариев пока нет.</p>
            ) : (
              <ul className="max-h-48 space-y-2 overflow-y-auto pr-1">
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

            <form onSubmit={submitComment} className="mt-3 space-y-2">
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Введите комментарий или итоговое решение по заявке..."
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Добавить комментарий
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
