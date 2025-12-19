import express from 'express'
import { getIngredients, createIngredient, updateIngredient, deleteIngredient } from '../controllers/ingredients.controller.js'
import { authenticateUser } from '../middleware/auth.js'

const router = express.Router()

// All routes require authentication
router.use(authenticateUser)

router.get('/', getIngredients)
router.post('/', createIngredient)
router.put('/:id', updateIngredient)
router.delete('/:id', deleteIngredient)

export default router

