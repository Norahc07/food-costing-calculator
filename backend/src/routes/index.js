import express from 'express'
import ingredientsRoutes from './ingredients.routes.js'
import recipesRoutes from './recipes.routes.js'
import opexRoutes from './opex.routes.js'
import calculateRoutes from './calculate.routes.js'

const router = express.Router()

router.use('/ingredients', ingredientsRoutes)
router.use('/recipes', recipesRoutes)
router.use('/opex', opexRoutes)
router.use('/calculate', calculateRoutes)

export default router

