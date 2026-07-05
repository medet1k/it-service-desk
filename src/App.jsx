import { AppProvider, useApp } from './context/AppContext'
import Header from './components/Header'
import EmployeePortal from './components/employee/EmployeePortal'
import AdminDashboard from './components/admin/AdminDashboard'

function AppShell() {
  const { currentUser } = useApp()

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main>{currentUser.role === 'admin' ? <AdminDashboard /> : <EmployeePortal />}</main>
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}

export default App
