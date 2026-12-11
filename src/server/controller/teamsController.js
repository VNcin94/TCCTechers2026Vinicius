import { db } from '../../db/index.js';
import {teamsTable} from '../../db/schemas/schema_teams.js';
import { eq } from 'drizzle-orm';

async function getTeam(req, res) {
   
    try {
        const teams = await db.select().from(teamsTable);
        res.status(200).json(teams);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.error('Erro ao buscar os times:', error);
    };
}
async function getTeamByID(req, res) {
    
   try{
    console.log(req.params._id);
    const { _id } = req.params;
    const team = await db.select().from(teamsTable).where(eq(teamsTable.id_team, _id));
    res.status(200).json(team);
   } catch (error) {
        res.status(500).json({ error: error.message });

   }
};

export default { getTeam, getTeamByID }