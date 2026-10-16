import express from 'express'
import {db} from '../../db'
import {teamsTable} from '../../db/schemas/schema_teams.js'
const teamsRouter = express.Router()
teamsRouter.get('/', (req, res) => {
  res.send('Rota de times')
});
teamsRouter.post('/', async(req, res) => {
    try {
        const { name, shield, city, year_foundation, date_created, history, description, state } = req.body;
        const newTeam = await db.insert(teamsTable).values({ name, shield, city, year_foundation, date_created, history, description, state });
        res.status(201).json(newTeam);
    } catch (error) {
        console.error('Error creating team:', error);
        res.status(500).json({ error: 'Não foi possível criar o time' });
    }
});

export default teamsRouter