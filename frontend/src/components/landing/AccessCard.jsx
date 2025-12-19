import { HiSparkles } from 'react-icons/hi'
import Button from '../common/Button.jsx'

const AccessCard = ({ 
  type, 
  onClick, 
  buttonText,
  buttonVariant = 'primary'
}) => {

  const cardStyles = {
    guest: {
      border: 'border-primary-300',
      bg: 'bg-gradient-to-br from-primary-50/80 via-white/90 to-primary-50/60',
      hoverBg: 'hover:from-primary-100/90 hover:via-white hover:to-primary-100/70',
      iconBg: 'bg-gradient-to-br from-primary-400 to-primary-600',
      iconColor: 'text-white',
      glow: 'hover:shadow-primary-200/50'
    },
    admin: {
      border: 'border-gray-300',
      bg: 'bg-gradient-to-br from-gray-50/80 via-white/90 to-slate-50/60',
      hoverBg: 'hover:from-gray-100/90 hover:via-white hover:to-slate-100/70',
      iconBg: 'bg-gradient-to-br from-gray-400 to-gray-600',
      iconColor: 'text-white',
      glow: 'hover:shadow-gray-300/50'
    }
  }

  const style = cardStyles[type] || cardStyles.guest

  return (
    <div
      className={`
        relative rounded-2xl p-8
        backdrop-blur-sm
        transition-all duration-500 ease-out
        group
        overflow-hidden
        flex flex-col items-center justify-center
      `}
    >
      {/* Button */}
      <div className="relative z-10">
        <Button
          variant={buttonVariant}
          onClick={onClick}
          className="w-full group-hover:shadow-lg transition-all duration-300"
        >
          <span className="flex items-center justify-center">
            {buttonText}
            <HiSparkles className="ml-2 group-hover:animate-pulse" />
          </span>
        </Button>
      </div>


      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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

export default AccessCard

