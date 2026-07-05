export function formatDateTime(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function formatDurationHours(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '—'
  const totalHours = ms / (1000 * 60 * 60)
  if (totalHours < 1) return `${Math.round(ms / (1000 * 60))} мин`
  if (totalHours < 24) return `${totalHours.toFixed(1)} ч`
  const days = Math.floor(totalHours / 24)
  const hours = Math.round(totalHours % 24)
  return `${days} дн ${hours} ч`
}

export function monthLabel(monthStr) {
  const [year, month] = monthStr.split('-').map(Number)
  const d = new Date(year, month - 1, 1)
  return d.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
}

export function currentMonthValue() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}
