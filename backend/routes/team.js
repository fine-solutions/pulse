import express from 'express';
import { readTeamList } from '../models/team.js';
import { isTokenValid } from '../auth/token.js';

export async function getTeamRouter(db) {
  const router = express.Router();

  const timelog = (request, response, next) => {
    const eventTime = new Date();
    console.log(`${eventTime.toLocaleDateString('ru-RU')} ${eventTime.toLocaleTimeString('ru-RU')}: ${request.method} — ${request.originalUrl}`);
    next();
  }
  router.use(timelog);

  router.get('/', async (request, response) => {
    if (isTokenValid(request, response)) {
      const teamList = await readTeamList(db);
      response.json(teamList);
    }
  })

  return router;
}
