import { useEffect, useRef } from 'react'

const AnimatedBackground = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    // Create floating shapes dynamically
    const container = containerRef.current
    if (!container) return

    const shapes = []
    const shapeCount = 25 // Increased for more visual impact

    // Create shapes
    for (let i = 0; i < shapeCount; i++) {
      const shape = document.createElement('div')
      const size = Math.random() * 80 + 30 // 30-110px
      const shapeType = Math.floor(Math.random() * 4) // 0: circle, 1: triangle, 2: square, 3: blob
      
      // Random starting position
      const startX = Math.random() * 100
      const startY = Math.random() * 100
      
      // Random animation duration (15-30s for slower, smoother movement)
      const duration = Math.random() * 15 + 15
      
      // Random delay
      const delay = Math.random() * 5
      
      // Random color variation
      const colorVariation = Math.random()
      let bgColor = ''
      if (colorVariation < 0.33) {
        bgColor = 'rgba(59, 130, 246, 0.25)' // Blue
      } else if (colorVariation < 0.66) {
        bgColor = 'rgba(37, 99, 235, 0.2)' // Darker blue
      } else {
        bgColor = 'rgba(96, 165, 250, 0.3)' // Lighter blue
      }
      
      // Shape styling
      shape.style.position = 'absolute'
      shape.style.width = `${size}px`
      shape.style.height = `${size}px`
      shape.style.left = `${startX}%`
      shape.style.top = `${startY}%`
      shape.style.opacity = Math.random() * 0.4 + 0.15
      shape.style.animationDuration = `${duration}s`
      shape.style.animationDelay = `${delay}s`
      shape.style.willChange = 'transform, opacity'
      shape.style.filter = 'blur(1px)'
      
      // Shape type styling
      if (shapeType === 0) {
        // Circle
        shape.style.borderRadius = '50%'
        shape.style.background = `radial-gradient(circle, ${bgColor}, rgba(59, 130, 246, 0.1))`
        shape.style.animationName = 'floatCircle'
        shape.style.boxShadow = `0 0 ${size}px ${bgColor}`
      } else if (shapeType === 1) {
        // Triangle
        shape.style.width = '0'
        shape.style.height = '0'
        shape.style.borderLeft = `${size/2}px solid transparent`
        shape.style.borderRight = `${size/2}px solid transparent`
        shape.style.borderBottom = `${size}px solid ${bgColor}`
        shape.style.background = 'none'
        shape.style.animationName = 'floatTriangle'
        shape.style.filter = 'none'
      } else if (shapeType === 2) {
        // Square
        shape.style.borderRadius = '12px'
        shape.style.background = `linear-gradient(135deg, ${bgColor}, rgba(59, 130, 246, 0.15))`
        shape.style.animationName = 'floatSquare'
        shape.style.boxShadow = `0 0 ${size/2}px ${bgColor}`
      } else {
        // Blob
        shape.style.borderRadius = '30% 70% 70% 30% / 30% 30% 70% 70%'
        shape.style.background = `radial-gradient(ellipse, ${bgColor}, rgba(59, 130, 246, 0.1))`
        shape.style.animationName = 'floatBlob'
        shape.style.boxShadow = `0 0 ${size}px ${bgColor}`
      }
      
      container.appendChild(shape)
      shapes.push(shape)
    }

    // Cleanup
    return () => {
      shapes.forEach(shape => {
        if (shape.parentNode) {
          shape.parentNode.removeChild(shape)
        }
      })
    }
  }, [])

  return (
    <>
      <style>{`
        @keyframes floatCircle {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 0.15;
          }
          25% {
            transform: translate(50px, -40px) rotate(90deg) scale(1.1);
            opacity: 0.35;
          }
          50% {
            transform: translate(-30px, -60px) rotate(180deg) scale(0.9);
            opacity: 0.25;
          }
          75% {
            transform: translate(-50px, 30px) rotate(270deg) scale(1.05);
            opacity: 0.3;
          }
        }
        
        @keyframes floatTriangle {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.2;
          }
          33% {
            transform: translate(60px, 40px) rotate(120deg);
            opacity: 0.4;
          }
          66% {
            transform: translate(-40px, 50px) rotate(240deg);
            opacity: 0.25;
          }
        }
        
        @keyframes floatSquare {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 0.15;
          }
          25% {
            transform: translate(-35px, -50px) rotate(90deg) scale(1.1);
            opacity: 0.3;
          }
          50% {
            transform: translate(45px, -30px) rotate(180deg) scale(0.95);
            opacity: 0.25;
          }
          75% {
            transform: translate(30px, 45px) rotate(270deg) scale(1.05);
            opacity: 0.2;
          }
        }
        
        @keyframes floatBlob {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
            opacity: 0.2;
          }
          25% {
            transform: translate(40px, -50px) rotate(90deg) scale(1.15);
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
            opacity: 0.35;
          }
          50% {
            transform: translate(-50px, -30px) rotate(180deg) scale(0.9);
            border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
            opacity: 0.25;
          }
          75% {
            transform: translate(-30px, 50px) rotate(270deg) scale(1.1);
            border-radius: 70% 30% 50% 50% / 30% 50% 50% 70%;
            opacity: 0.3;
          }
        }
        
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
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
      {/* Animated gradient background */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'linear-gradient(-45deg, #eff6ff, #dbeafe, #bfdbfe, #93c5fd, #60a5fa, #3b82f6)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite',
        }}
      />
      <div
        ref={containerRef}
        className="fixed inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      />
      {/* Multiple gradient overlays for depth */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary-50/60 via-transparent to-primary-100/40 pointer-events-none z-0" />
      <div className="fixed inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent pointer-events-none z-0" />
    </>
  )
}

export default AnimatedBackground

