import express from 'express'
import { getOPEX, createOPEX, updateOPEX, deleteOPEX } from '../controllers/opex.controller.js'
import { authenticateUser } from '../middleware/auth.js'

const router = express.Router()

// All routes require authentication
router.use(authenticateUser)

router.get('/', getOPEX)
router.post('/', createOPEX)
router.put('/:id', updateOPEX)
router.delete('/:id', deleteOPEX)

export default router

