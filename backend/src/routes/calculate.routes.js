import express from 'express'
import { calculateCosts } from '../controllers/calculate.controller.js'
import { authenticateUser } from '../middleware/auth.js'

const router = express.Router()

// All routes require authentication
router.use(authenticateUser)

router.post('/', calculateCosts)

export default router

