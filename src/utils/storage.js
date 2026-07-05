import { INITIAL_TICKETS, USERS } from '../data/mockData'

const STORAGE_KEY = 'helpdesk_db_v1'
const CURRENT_USER_KEY = 'helpdesk_current_user_v1'

export function loadTickets() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TICKETS))
    return structuredClone(INITIAL_TICKETS)
  }
  try {
    return JSON.parse(raw)
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TICKETS))
    return structuredClone(INITIAL_TICKETS)
  }
}

export function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
}

export function resetTickets() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TICKETS))
  return structuredClone(INITIAL_TICKETS)
}

export function loadCurrentUserId() {
  const id = localStorage.getItem(CURRENT_USER_KEY)
  if (id && USERS.some((u) => u.id === id)) return id
  return USERS[0].id
}

export function saveCurrentUserId(id) {
  localStorage.setItem(CURRENT_USER_KEY, id)
}

export function nextTicketId(tickets) {
  const max = tickets.reduce((acc, t) => {
    const num = Number(t.id.replace('TCK-', ''))
    return Number.isFinite(num) && num > acc ? num : acc
  }, 1000)
  return `TCK-${max + 1}`
}
