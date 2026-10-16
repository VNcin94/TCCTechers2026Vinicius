import express from 'express'

const app = express() //instancia o express
const port = 3000

//Definir rota e retorno:
app.get('/', (req, res) => {
  res.send('Hello World!')
})

