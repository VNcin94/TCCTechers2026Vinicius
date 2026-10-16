import express from 'express'
import bigRoutes from './routes/bigRoutes.js'
const app = express() //instancia o express
const port = 3000

//Definir rota e retorno:
app.use(express.json())
app.use('/', bigRoutes)


app.listen(3000)