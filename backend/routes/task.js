import express from 'express';
import { readTaskList } from '../models/task.js';
import { isTokenValid } from '../auth/token.js';

export async function getTaskRouter(db) {
  const router = express.Router();

  const timelog = (request, response, next) => {
    const eventTime = new Date();
    console.log(`${eventTime.toLocaleDateString('ru-RU')} ${eventTime.toLocaleTimeString('ru-RU')}: ${request.method} — ${request.originalUrl}`);
    next();
  }
  router.use(timelog);

  router.get('/', async (request, response) => {
    if (isTokenValid(request, response)) {
      const taskList = await readTaskList(db);
      response.json(taskList);
    }
  })

  return router;
}
