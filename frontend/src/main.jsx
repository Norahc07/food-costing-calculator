import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'
import { registerServiceWorker } from './utils/registerServiceWorker.js'
import { showBrowserWarning } from './utils/browserCompatibility.js'

// Check browser compatibility
if (!showBrowserWarning()) {
  // If browser is incompatible, show error message
  document.getElementById('root').innerHTML = `
    <div style="padding: 40px; text-align: center; font-family: Arial, sans-serif;">
      <h1 style="color: #dc2626;">Browser Not Supported</h1>
      <p style="font-size: 18px; margin: 20px 0;">
        Your browser is not supported. Please use a modern browser:
      </p>
      <ul style="list-style: none; padding: 0; font-size: 16px;">
        <li style="margin: 10px 0;">✓ Google Chrome (latest version)</li>
        <li style="margin: 10px 0;">✓ Mozilla Firefox (latest version)</li>
        <li style="margin: 10px 0;">✓ Microsoft Edge (latest version)</li>
        <li style="margin: 10px 0;">✓ Apple Safari (latest version)</li>
      </ul>
    </div>
  `
} else {
  // Initialize React app
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )

  // Register service worker for PWA
  registerServiceWorker()
}
