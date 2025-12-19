import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { HiLockClosed } from 'react-icons/hi'
import AnimatedBackground from '../components/landing/AnimatedBackground.jsx'
import Input from '../components/common/Input.jsx'
import Button from '../components/common/Button.jsx'

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin101603'
}

// Debug: Log credentials on module load (remove in production)
console.log('Admin credentials configured:', {
  username: ADMIN_CREDENTIALS.username,
  passwordLength: ADMIN_CREDENTIALS.password.length
})

const AdminLoginPage = () => {
  const navigate = useNavigate()
  const { setUserMode } = useApp()
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  })
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLoginChange = (e) => {
    const { name, value } = e.target
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (loginError) {
      setLoginError('')
    }
  }

  const handleAdminLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setLoginError('')

    // Simple validation
    if (!loginData.username.trim() || !loginData.password.trim()) {
      setLoginError('Please enter both username and password')
      setLoading(false)
      return
    }

    // Simulate authentication check (add small delay for UX)
    await new Promise(resolve => setTimeout(resolve, 500))

    // Check credentials - normalize whitespace and compare
    const enteredUsername = loginData.username.trim()
    const enteredPassword = loginData.password.trim()
    const expectedUsername = ADMIN_CREDENTIALS.username
    const expectedPassword = ADMIN_CREDENTIALS.password
    
    // Debug logging (remove in production)
    console.log('Login attempt:', {
      enteredUsername,
      enteredPasswordLength: enteredPassword.length,
      expectedUsername,
      expectedPasswordLength: expectedPassword.length,
      usernameMatch: enteredUsername === expectedUsername,
      passwordMatch: enteredPassword === expectedPassword,
      fullMatch: enteredUsername === expectedUsername && enteredPassword === expectedPassword
    })
    
    if (enteredUsername === expectedUsername && enteredPassword === expectedPassword) {
      // Success - set admin mode
      setUserMode('admin')
      // Wait a bit longer to ensure state is saved and context updates
      await new Promise(resolve => setTimeout(resolve, 200))
      // Navigate to dashboard
      navigate('/dashboard', { replace: true })
      setLoading(false)
    } else {
      setLoginError('Invalid username or password')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      <div className="max-w-md w-full relative z-10">
        {/* Login Card */}
        <div 
          className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/50 p-8 md:p-10"
          style={{ animation: 'fadeInUp 0.8s ease-out' }}
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-600 rounded-2xl flex items-center justify-center shadow-lg">
              <HiLockClosed className="text-3xl text-white" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Admin Login
          </h1>
          <p className="text-sm text-gray-600 text-center mb-8">
            Enter your credentials to access the admin panel
          </p>

          {/* Login Form */}
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <Input
              label="Username"
              name="username"
              type="text"
              value={loginData.username}
              onChange={handleLoginChange}
              placeholder="Enter username"
              required
              autoComplete="username"
              disabled={loading}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={loginData.password}
              onChange={handleLoginChange}
              placeholder="Enter password"
              required
              autoComplete="current-password"
              disabled={loading}
            />

            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">{loginError}</p>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading || !loginData.username.trim() || !loginData.password.trim()}
            >
              {loading ? 'Authenticating...' : 'Login'}
            </Button>
          </form>

          {/* Back to Landing */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Global Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  )
}

export default AdminLoginPage

