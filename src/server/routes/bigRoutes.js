import teamsRoutes from './teamsRoutes.js'
import express from 'express'

const bigRoutes = express.Router()
bigRoutes.use('/teams', teamsRoutes)

export default bigRoutes
