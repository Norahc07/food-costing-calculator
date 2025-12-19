/**
 * Browser compatibility utilities
 * Checks for required features and provides fallbacks
 */

export const checkBrowserCompatibility = () => {
  const issues = []

  // Check for required features
  if (typeof Promise === 'undefined') {
    issues.push('Promise support is required')
  }

  if (typeof fetch === 'undefined') {
    issues.push('Fetch API is required')
  }

  if (typeof localStorage === 'undefined') {
    issues.push('LocalStorage is required')
  }

  // Check for ES6 features
  try {
    eval('const test = () => {}; class Test {}')
  } catch (e) {
    issues.push('ES6 features are required')
  }

  // Check for Service Worker support
  if (!('serviceWorker' in navigator)) {
    console.warn('Service Worker not supported - PWA features will be limited')
  }

  // Check for IndexedDB (used by Firestore)
  if (!window.indexedDB) {
    console.warn('IndexedDB not supported - some features may not work offline')
  }

  return {
    compatible: issues.length === 0,
    issues
  }
}

export const getBrowserInfo = () => {
  const ua = navigator.userAgent
  let browser = 'Unknown'
  let version = 'Unknown'

  // Detect browser
  if (ua.indexOf('Chrome') > -1 && ua.indexOf('Edg') === -1) {
    browser = 'Chrome'
    const match = ua.match(/Chrome\/(\d+)/)
    version = match ? match[1] : 'Unknown'
  } else if (ua.indexOf('Firefox') > -1) {
    browser = 'Firefox'
    const match = ua.match(/Firefox\/(\d+)/)
    version = match ? match[1] : 'Unknown'
  } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
    browser = 'Safari'
    const match = ua.match(/Version\/(\d+)/)
    version = match ? match[1] : 'Unknown'
  } else if (ua.indexOf('Edg') > -1) {
    browser = 'Edge'
    const match = ua.match(/Edg\/(\d+)/)
    version = match ? match[1] : 'Unknown'
  } else if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident') > -1) {
    browser = 'Internet Explorer'
    const match = ua.match(/(?:MSIE |rv:)(\d+)/)
    version = match ? match[1] : 'Unknown'
  }

  return { browser, version }
}

export const showBrowserWarning = () => {
  const compatibility = checkBrowserCompatibility()
  const browserInfo = getBrowserInfo()

  if (!compatibility.compatible) {
    console.warn('Browser compatibility issues detected:', compatibility.issues)
  }

  // Warn about Internet Explorer
  if (browserInfo.browser === 'Internet Explorer') {
    alert('Internet Explorer is not supported. Please use a modern browser like Chrome, Firefox, Safari, or Edge.')
    return false
  }

  // Warn about very old browsers
  if (browserInfo.browser !== 'Unknown') {
    const versionNum = parseInt(browserInfo.version)
    if (versionNum < 90 && browserInfo.browser === 'Chrome') {
      console.warn('You are using an older version of Chrome. Some features may not work correctly.')
    }
    if (versionNum < 88 && browserInfo.browser === 'Firefox') {
      console.warn('You are using an older version of Firefox. Some features may not work correctly.')
    }
  }

  return true
}

