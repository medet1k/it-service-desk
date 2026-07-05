import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { USERS, userById } from '../data/mockData'
import {
  loadTickets,
  saveTickets,
  resetTickets,
  loadCurrentUserId,
  saveCurrentUserId,
  nextTicketId,
} from '../utils/storage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [tickets, setTickets] = useState(() => loadTickets())
  const [currentUserId, setCurrentUserId] = useState(() => loadCurrentUserId())

  useEffect(() => {
    saveTickets(tickets)
  }, [tickets])

  useEffect(() => {
    saveCurrentUserId(currentUserId)
  }, [currentUserId])

  const currentUser = useMemo(() => userById(currentUserId) ?? USERS[0], [currentUserId])

  function switchUser(id) {
    setCurrentUserId(id)
  }

  function addTicket({ subject, description, category, priority }) {
    const now = new Date().toISOString()
    const ticket = {
      id: nextTicketId(tickets),
      subject,
      description,
      category,
      priority,
      status: 'new',
      createdBy: currentUser.id,
      createdAt: now,
      updatedAt: now,
      resolvedAt: null,
      comments: [],
    }
    setTickets((prev) => [ticket, ...prev])
    return ticket.id
  }

  function updateTicketStatus(ticketId, status) {
    const now = new Date().toISOString()
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status,
              updatedAt: now,
              resolvedAt: status === 'resolved' || status === 'closed' ? t.resolvedAt ?? now : null,
            }
          : t,
      ),
    )
  }

  function addComment(ticketId, text, author) {
    const now = new Date().toISOString()
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              updatedAt: now,
              comments: [
                ...t.comments,
                {
                  id: `c${t.comments.length + 1}-${Date.now()}`,
                  author: author.name,
                  role: author.role,
                  text,
                  createdAt: now,
                },
              ],
            }
          : t,
      ),
    )
  }

  function resetDemoData() {
    setTickets(resetTickets())
  }

  const value = {
    users: USERS,
    tickets,
    currentUser,
    switchUser,
    addTicket,
    updateTicketStatus,
    addComment,
    resetDemoData,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
