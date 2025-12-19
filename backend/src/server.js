import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import ingredientsRoutes from './routes/ingredients.routes.js'
import recipesRoutes from './routes/recipes.routes.js'
import opexRoutes from './routes/opex.routes.js'
import calculateRoutes from './routes/calculate.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/ingredients', ingredientsRoutes)
app.use('/api/recipes', recipesRoutes)
app.use('/api/opex', opexRoutes)
app.use('/api/calculate', calculateRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Food Costing Calculator API is running' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

