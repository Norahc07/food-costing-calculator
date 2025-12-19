import admin from 'firebase-admin'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Initialize Firebase Admin SDK
let serviceAccount

try {
  // Try to load from serviceAccount.json file first
  const serviceAccountPath = join(__dirname, '../../serviceAccount.json')
  const serviceAccountFile = readFileSync(serviceAccountPath, 'utf8')
  serviceAccount = JSON.parse(serviceAccountFile)
} catch (error) {
  // If file doesn't exist, use environment variables
  console.log('serviceAccount.json not found, using environment variables')
  serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL
  }
}

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    })
    console.log('Firebase Admin initialized successfully')
  } catch (error) {
    console.error('Error initializing Firebase Admin:', error)
  }
}

export const db = admin.firestore()
export default admin
