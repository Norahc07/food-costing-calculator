import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext.jsx'
import Layout from './components/common/Layout.jsx'
import LandingPage from './pages/LandingPage.jsx'
import AdminLoginPage from './pages/AdminLoginPage.jsx'
import IngredientsPage from './pages/IngredientsPage.jsx'
import RecipesPage from './pages/RecipesPage.jsx'
import CalculatorPage from './pages/CalculatorPage.jsx'
import OPEXPage from './pages/OPEXPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { userMode, loading } = useApp()
  
  // Wait for context to load before checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }
  
  // STRICT: Check if user is authenticated - must be 'guest' or 'admin'
  // This prevents direct URL access without proper authentication
  // Check localStorage directly to prevent cached access
  const cachedUserMode = localStorage.getItem('foodCosting_userMode')
  let validUserMode = null
  
  try {
    const parsed = cachedUserMode ? JSON.parse(cachedUserMode) : null
    if (parsed === 'guest' || parsed === 'admin') {
      validUserMode = parsed
    }
  } catch (e) {
    // Invalid cache, clear it
    localStorage.removeItem('foodCosting_userMode')
  }
  
  // Double-check: userMode from context AND cache must match
  if (!userMode || !validUserMode || userMode !== validUserMode || (userMode !== 'guest' && userMode !== 'admin')) {
    // Clear ALL cached data to prevent unauthorized access
    localStorage.removeItem('foodCosting_userMode')
    localStorage.removeItem('foodCosting_calculator')
    localStorage.removeItem('foodCosting_orderSimulation')
    localStorage.removeItem('foodCosting_ingredients')
    // Force redirect to landing page
    return <Navigate to="/" replace />
  }
  
  // Check if admin access is required
  if (requireAdmin && userMode !== 'admin') {
    // Clear cache and redirect to landing page
    localStorage.removeItem('foodCosting_userMode')
    return <Navigate to="/" replace />
  }
  
  return children
}

// Public Route Component - Only accessible when NOT authenticated
// Exception: /admin can be accessed even when authenticated (for logout/login flow)
const PublicRoute = ({ children, allowWhenAuthenticated = false }) => {
  const { userMode, loading } = useApp()
  
  // Wait for context to load
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }
  
  // If user is already authenticated and route doesn't allow authenticated access, redirect to dashboard
  // BUT: Always allow access to /admin route (for logout/login flow)
  if (!allowWhenAuthenticated && (userMode === 'guest' || userMode === 'admin')) {
    // Check if we're trying to access /admin - always allow it
    const currentPath = window.location.pathname
    if (currentPath === '/admin') {
      return children
    }
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <PublicRoute>
            <LandingPage />
          </PublicRoute>
        } 
      />
      <Route 
        path="/admin" 
        element={
          <PublicRoute allowWhenAuthenticated={true}>
            <AdminLoginPage />
          </PublicRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Layout>
              <DashboardPage />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ingredients" 
        element={
          <ProtectedRoute>
            <Layout>
              <IngredientsPage />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/recipes" 
        element={
          <ProtectedRoute>
            <Layout>
              <RecipesPage />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/calculator" 
        element={
          <ProtectedRoute>
            <Layout>
              <CalculatorPage />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/opex" 
        element={
          <ProtectedRoute>
            <Layout>
              <OPEXPage />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AppProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <AppRoutes />
      </Router>
    </AppProvider>
  )
}

export default App
