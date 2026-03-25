import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { UserProvider } from '@/entities/user'
import { Header } from '@/widgets/header'
import { Sidebar } from '@/widgets/sidebar'
import { HomePage } from '@/pages/home'
import { DashboardPage } from '@/pages/dashboard'
import { ROUTES } from '@/shared/config/routes'

export function App() {
  return (
    <UserProvider>
      <Router>
        <Header />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 max-w-6xl mx-auto px-[var(--spacing-lg)] py-[var(--spacing-xl)]">
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  )
}
