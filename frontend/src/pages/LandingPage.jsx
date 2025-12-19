import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FaDollarSign, FaPercent, FaChartLine } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import AnimatedBackground from '../components/landing/AnimatedBackground.jsx'
import Button from '../components/common/Button.jsx'

const LandingPage = () => {
  const navigate = useNavigate()
  const { setUserMode } = useApp()
  const [activeCard, setActiveCard] = useState(null)

  const handleContinueAsGuest = () => {
    setUserMode('guest')
    // Small delay to ensure state is saved before navigation
    setTimeout(() => {
      navigate('/dashboard', { replace: true })
    }, 100)
  }

  const handleCardClick = (cardIndex) => {
    setActiveCard(activeCard === cardIndex ? null : cardIndex)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      <div className="max-w-6xl w-full relative z-10 flex flex-col items-center justify-center min-h-[60vh]">
        {/* Hero Section - Centered */}
        <div className="text-center relative w-full">
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse"></div>
          </div>
          <div className="relative z-10">
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-primary-700 mb-6 tracking-tight leading-tight"
              style={{
                textShadow: '0 4px 30px rgba(59, 130, 246, 0.25), 0 2px 10px rgba(255, 255, 255, 0.9)',
                animation: 'fadeInDown 1s ease-out',
                fontSmoothing: 'antialiased',
                WebkitFontSmoothing: 'antialiased',
                letterSpacing: '-0.02em',
              }}
            >
              Food Costing Calculator
            </h1>
            <p 
              className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto font-heading font-medium leading-relaxed"
              style={{
                animation: 'fadeInUp 1s ease-out 0.2s both',
                textShadow: '0 2px 15px rgba(255, 255, 255, 0.9)',
              }}
            >
              Calculate your food costs, set profit margins, and optimize your pricing for your business
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 mt-20 px-2 md:px-0">
          <div 
            className={`relative text-center transition-all duration-500 group cursor-pointer ${activeCard === 0 ? 'scale-105 md:scale-100' : 'hover:scale-105'}`}
            style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}
            onClick={() => handleCardClick(0)}
          >
            {/* Circular Background with Content Inside */}
            <div className={`w-32 h-32 sm:w-44 sm:h-44 md:w-80 md:h-80 bg-gradient-to-br from-primary-100/50 to-primary-200/40 rounded-full mx-auto flex flex-col items-center justify-center shadow-xl md:shadow-2xl backdrop-blur-md border-2 transition-all duration-500 p-4 sm:p-6 md:p-8 ${
              activeCard === 0 
                ? 'shadow-primary-300/50 border-primary-300/80 scale-110 md:scale-100' 
                : 'border-primary-200/60 group-hover:shadow-primary-300/50 group-hover:border-primary-300/80 md:group-hover:scale-110'
            }`}>
              {/* Icon */}
              <div className={`w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md md:shadow-lg mb-1.5 sm:mb-2 md:mb-4 transition-all duration-500 ${
                activeCard === 0 
                  ? 'scale-110 rotate-6 md:scale-100 md:rotate-0' 
                  : 'group-hover:scale-110 group-hover:rotate-6'
              }`}>
                <FaDollarSign className={`text-lg sm:text-2xl md:text-3xl text-primary-600 transition-transform duration-500 ${
                  activeCard === 0 ? 'scale-125 md:scale-100' : 'group-hover:scale-125'
                }`} />
              </div>
              {/* Title */}
              <h3 className={`text-xs sm:text-base md:text-xl font-bold mb-0 md:mb-3 transition-colors duration-300 leading-tight ${
                activeCard === 0 
                  ? 'text-primary-600' 
                  : 'text-primary-600 group-hover:text-primary-700'
              }`}>Cost Calculation</h3>
              {/* Description */}
              <p className="text-[8px] sm:text-[9px] md:text-sm text-gray-700 leading-tight md:leading-relaxed px-1 md:px-2 hidden md:block">
                Calculate ingredient costs, batch costs, and per-order pricing accurately
              </p>
            </div>
          </div>
          <div 
            className={`relative text-center transition-all duration-500 group cursor-pointer ${activeCard === 1 ? 'scale-105 md:scale-100' : 'hover:scale-105'}`}
            style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
            onClick={() => handleCardClick(1)}
          >
            {/* Circular Background with Content Inside */}
            <div className={`w-32 h-32 sm:w-44 sm:h-44 md:w-80 md:h-80 bg-gradient-to-br from-green-100/50 to-green-200/40 rounded-full mx-auto flex flex-col items-center justify-center shadow-xl md:shadow-2xl backdrop-blur-md border-2 transition-all duration-500 p-4 sm:p-6 md:p-8 ${
              activeCard === 1 
                ? 'shadow-green-300/50 border-green-300/80 scale-110 md:scale-100' 
                : 'border-green-200/60 group-hover:shadow-green-300/50 group-hover:border-green-300/80 md:group-hover:scale-110'
            }`}>
              {/* Icon */}
              <div className={`w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md md:shadow-lg mb-1.5 sm:mb-2 md:mb-4 transition-all duration-500 ${
                activeCard === 1 
                  ? 'scale-110 rotate-6 md:scale-100 md:rotate-0' 
                  : 'group-hover:scale-110 group-hover:rotate-6'
              }`}>
                <FaPercent className={`text-lg sm:text-2xl md:text-3xl text-green-600 transition-transform duration-500 ${
                  activeCard === 1 ? 'scale-125 md:scale-100' : 'group-hover:scale-125'
                }`} />
              </div>
              {/* Title */}
              <h3 className={`text-xs sm:text-base md:text-xl font-bold mb-0 md:mb-3 transition-colors duration-300 leading-tight ${
                activeCard === 1 
                  ? 'text-green-600' 
                  : 'text-green-600 group-hover:text-green-700'
              }`}>Profit Analysis</h3>
              {/* Description */}
              <p className="text-[8px] sm:text-[9px] md:text-sm text-gray-700 leading-tight md:leading-relaxed px-1 md:px-2 hidden md:block">
                Set target profit margins and analyze profitability with detailed reports
              </p>
            </div>
          </div>
          <div 
            className={`relative text-center transition-all duration-500 group cursor-pointer ${activeCard === 2 ? 'scale-105 md:scale-100' : 'hover:scale-105'}`}
            style={{ animation: 'fadeInUp 0.8s ease-out 0.5s both' }}
            onClick={() => handleCardClick(2)}
          >
            {/* Circular Background with Content Inside */}
            <div className={`w-32 h-32 sm:w-44 sm:h-44 md:w-80 md:h-80 bg-gradient-to-br from-blue-100/50 to-blue-200/40 rounded-full mx-auto flex flex-col items-center justify-center shadow-xl md:shadow-2xl backdrop-blur-md border-2 transition-all duration-500 p-4 sm:p-6 md:p-8 ${
              activeCard === 2 
                ? 'shadow-blue-300/50 border-blue-300/80 scale-110 md:scale-100' 
                : 'border-blue-200/60 group-hover:shadow-blue-300/50 group-hover:border-blue-300/80 md:group-hover:scale-110'
            }`}>
              {/* Icon */}
              <div className={`w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md md:shadow-lg mb-1.5 sm:mb-2 md:mb-4 transition-all duration-500 ${
                activeCard === 2 
                  ? 'scale-110 rotate-6 md:scale-100 md:rotate-0' 
                  : 'group-hover:scale-110 group-hover:rotate-6'
              }`}>
                <FaChartLine className={`text-lg sm:text-2xl md:text-3xl text-blue-600 transition-transform duration-500 ${
                  activeCard === 2 ? 'scale-125 md:scale-100' : 'group-hover:scale-125'
                }`} />
              </div>
              {/* Title */}
              <h3 className={`text-xs sm:text-base md:text-xl font-bold mb-0 md:mb-3 transition-colors duration-300 leading-tight ${
                activeCard === 2 
                  ? 'text-blue-600' 
                  : 'text-blue-600 group-hover:text-blue-700'
              }`}>Order Simulation</h3>
              {/* Description */}
              <p className="text-[8px] sm:text-[9px] md:text-sm text-gray-700 leading-tight md:leading-relaxed px-1 md:px-2 hidden md:block">
                Simulate different order volumes and see impact on profits instantly
              </p>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <div className="mt-8 md:mt-12 flex justify-center">
          <Button
            onClick={handleContinueAsGuest}
            variant="primary"
            className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.6s both' }}
          >
            <span className="flex items-center justify-center">
              Get Started
              <HiSparkles className="ml-2 group-hover:animate-pulse" />
            </span>
          </Button>
        </div>
      </div>

      {/* Global Animations */}
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes floatTitle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes expandWidth {
          from {
            width: 0;
            opacity: 0;
          }
          to {
            width: 6rem;
            opacity: 1;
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

export default LandingPage

