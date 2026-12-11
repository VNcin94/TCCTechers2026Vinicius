import express from 'express'
import teamsController from '../controller/teamsController.js'
import { db } from '../../db/index.js';
import {teamsTable} from '../../db/schemas/schema_teams.js'
const teamsRouter = express.Router()
teamsRouter.get('/:_id', teamsController.getTeamByID);
teamsRouter.get('/', teamsController.getTeam);

export default teamsRouter