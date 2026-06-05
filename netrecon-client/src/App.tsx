import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useRef, useEffect } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { ScanProvider } from './context/ScanContext'
import { WebSocketProvider } from './context/WebSocketContext'
import { Sidebar } from './components/Sidebar'
import { Navbar } from './components/Navbar'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { ScannerPage } from './pages/ScannerPage'
import { NetworksPage } from './pages/NetworksPage'
import { ClientsPage } from './pages/ClientsPage'
import { EventsPage } from './pages/EventsPage'
import { HandshakesPage } from './pages/HandshakesPage'
import { ReportsPage } from './pages/ReportsPage'
import { SettingsPage } from './pages/SettingsPage'

const qc = new QueryClient()

const isAuthenticated = () => localStorage.getItem('netrecon-auth') === 'true'

const ProtectedLayout = () => {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    mainRef.current?.scrollTo(0, 0)
  }, [location.pathname])

  if (!isAuthenticated()) return <Navigate to="/login" state={{ from: location }} replace />
  return (
    <div className="flex h-screen overflow-hidden bg-terminal-bg">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar />
        <main ref={mainRef} className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/dashboard"  element={<DashboardPage />} />
              <Route path="/scanner"    element={<ScannerPage />} />
              <Route path="/networks"   element={<NetworksPage />} />
              <Route path="/clients"    element={<ClientsPage />} />
              <Route path="/events"     element={<EventsPage />} />
              <Route path="/handshakes" element={<HandshakesPage />} />
              <Route path="/reports"    element={<ReportsPage />} />
              <Route path="/settings"   element={<SettingsPage />} />
              <Route path="*"           element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <ThemeProvider>
        <ScanProvider>
          <WebSocketProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/*"     element={<ProtectedLayout />} />
              </Routes>
            </BrowserRouter>
          </WebSocketProvider>
        </ScanProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
