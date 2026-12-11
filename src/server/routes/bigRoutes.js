import teamsRoutes from './teamsRoutes.js'
import express from 'express'
import usersRoutes from './usersRoutes.js'
import favoritesRoutes from './favoritesRoutes.js'


const bigRoutes = express.Router()
bigRoutes.use('/teams', teamsRoutes)
bigRoutes.use('/users', usersRoutes)
bigRoutes.use('/favorites', favoritesRoutes)
export default bigRoutes
