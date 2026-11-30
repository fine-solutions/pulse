import express from 'express';
import { readUserList } from '../models/user.js';
import { isTokenValid } from '../auth/token.js';

export async function getUserRouter(db) {
  const router = express.Router();

  const timelog = (request, response, next) => {
    const eventTime = new Date();
    console.log(`${eventTime.toLocaleDateString('ru-RU')} ${eventTime.toLocaleTimeString('ru-RU')}: ${request.method} — ${request.originalUrl}`);
    next();
  }
  router.use(timelog);

  router.get('/', async (request, response) => {
    if (isTokenValid(request, response)) {
      const userList = await readUserList(db);
      response.json(userList);
    }
  })

  return router;
}
