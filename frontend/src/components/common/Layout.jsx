import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { HiLogout } from 'react-icons/hi'
import Button from './Button.jsx'

const Layout = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { userMode, setUserMode } = useApp()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      setUserMode(null)
      // Clear all cached data
      localStorage.removeItem('foodCosting_userMode')
      localStorage.removeItem('foodCosting_calculator')
      localStorage.removeItem('foodCosting_orderSimulation')
      localStorage.removeItem('foodCosting_ingredients')
      navigate('/')
    }
  }

  const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/recipes', label: 'Recipes' },
    { path: '/ingredients', label: 'Ingredients' },
    { path: '/calculator', label: 'Calculator' },
    { path: '/opex', label: 'OPEX' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-lg sm:text-xl font-bold text-primary-600">
              Food Costing Calculator
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-2 lg:px-3 py-2 rounded-md text-xs lg:text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              {(userMode === 'admin' || userMode === 'guest') && (
                <Button
                  onClick={handleLogout}
                  variant="secondary"
                  className="ml-4 text-xs lg:text-sm px-3 py-1.5"
                >
                  <span className="flex items-center">
                    <HiLogout className="mr-1.5" />
                    Logout
                  </span>
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                {(userMode === 'admin' || userMode === 'guest') && (
                  <button
                    onClick={() => {
                      handleLogout()
                      setMobileMenuOpen(false)
                    }}
                    className="px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors flex items-center"
                  >
                    <HiLogout className="mr-2" />
                    Logout
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  )
}

export default Layout
