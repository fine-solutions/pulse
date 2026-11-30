import express from 'express';
import { readProjectList } from '../models/project.js';
import { isTokenValid } from '../auth/token.js';

export async function getProjectRouter(db) {
  const router = express.Router();

  const timelog = (request, response, next) => {
    const eventTime = new Date();
    console.log(`${eventTime.toLocaleDateString('ru-RU')} ${eventTime.toLocaleTimeString('ru-RU')}: ${request.method} — ${request.originalUrl}`);
    next();
  }
  router.use(timelog);

  router.get('/', async (request, response) => {
    if (isTokenValid(request, response)) {
      const projectList = await readProjectList(db);
      response.json(projectList);
    }
  })

  return router;
}
