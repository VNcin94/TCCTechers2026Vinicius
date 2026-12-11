import express from 'express'
import bigRoutes from './routes/bigRoutes.js'
import cors from 'cors'

const app = express()

const urlsPermitidas = ['http://localhost:3000', 'https://tcctechers2026viniciusfe-gtu8vqvqg-1vinicius.vercel.app']

app.use(cors({
    origin: urlsPermitidas,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())

app.use('/', bigRoutes)

export default app