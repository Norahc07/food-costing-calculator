/**
 * Service Worker Registration with Browser Compatibility Checks
 */
export const registerServiceWorker = () => {
  // Check if service workers are supported
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // Use a timeout to ensure page is fully loaded
      setTimeout(() => {
        navigator.serviceWorker
          .register('/service-worker.js')
          .then((registration) => {
            console.log('Service Worker registered successfully:', registration.scope)
            
            // Check for updates
            registration.addEventListener('updatefound', () => {
              const newWorker = registration.installing
              if (newWorker) {
                newWorker.addEventListener('statechange', () => {
                  if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // New service worker available
                    console.log('New service worker available. Refresh to update.')
                  }
                })
              }
            })
          })
          .catch((error) => {
            console.warn('Service Worker registration failed:', error)
            // Don't block the app if service worker fails
          })
      }, 1000) // Wait 1 second after page load
    })

    // Handle service worker updates
    let refreshing = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true
        // Optionally reload the page when new service worker takes control
        // window.location.reload()
      }
    })
  } else {
    console.warn('Service Workers are not supported in this browser. PWA features will be limited.')
  }
}
