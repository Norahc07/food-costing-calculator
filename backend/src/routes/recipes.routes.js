import express from 'express'
import { getRecipes, createRecipe, updateRecipe, deleteRecipe } from '../controllers/recipes.controller.js'
import { authenticateUser } from '../middleware/auth.js'

const router = express.Router()

// All routes require authentication
router.use(authenticateUser)

router.get('/', getRecipes)
router.post('/', createRecipe)
router.put('/:id', updateRecipe)
router.delete('/:id', deleteRecipe)

export default router

