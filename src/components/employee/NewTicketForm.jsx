import { useState } from 'react'
import { CATEGORIES, PRIORITIES } from '../../data/mockData'
import { useApp } from '../../context/AppContext'

const EMPTY = { subject: '', description: '', category: CATEGORIES[0].value, priority: 'medium' }

export default function NewTicketForm({ onCreated }) {
  const { addTicket } = useApp()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [successId, setSuccessId] = useState(null)

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {}
    if (!form.subject.trim()) nextErrors.subject = 'Укажите тему обращения'
    if (!form.description.trim()) nextErrors.description = 'Опишите проблему подробнее'
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    const id = addTicket(form)
    setSuccessId(id)
    setForm(EMPTY)
    setTimeout(() => {
      setSuccessId(null)
      onCreated?.(id)
    }, 1200)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-semibold text-slate-900">Новая заявка</h2>
        <p className="mt-1 text-sm text-slate-500">
          Опишите проблему как можно подробнее — это поможет быстрее найти решение.
        </p>

        {successId && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 shrink-0">
              <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
            </svg>
            Заявка {successId} создана. Переходим к списку ваших заявок…
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Тема обращения</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => set('subject', e.target.value)}
              placeholder="Например, «Не работает принтер»"
              className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${
                errors.subject ? 'border-red-300' : 'border-slate-300'
              }`}
            />
            {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Описание проблемы</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Что произошло, когда началось, какие сообщения об ошибках видите..."
              className={`w-full resize-none rounded-lg border px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${
                errors.description ? 'border-red-300' : 'border-slate-300'
              }`}
            />
            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Категория</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => set('category', c.value)}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    form.category === c.value
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Приоритет</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => set('priority', p.value)}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium ring-1 ring-inset transition-colors ${p.color} ${
                    form.priority === p.value ? 'outline outline-2 outline-offset-1 outline-indigo-500' : ''
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            Отправить заявку
          </button>
        </form>
      </div>
    </div>
  )
}
