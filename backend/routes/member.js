import express from 'express';
import { readMemberList } from '../models/member.js';
import { isTokenValid } from '../auth/token.js';

export async function getMemberRouter(db) {
  const router = express.Router();

  const timelog = (request, response, next) => {
    const eventTime = new Date();
    console.log(`${eventTime.toLocaleDateString('ru-RU')} ${eventTime.toLocaleTimeString('ru-RU')}: ${request.method} — ${request.originalUrl}`);
    next();
  }
  router.use(timelog);

  router.get('/', async (request, response) => {
    if (isTokenValid(request, response)) {
      const memberList = await readMemberList(db);
      response.json(memberList);
    }
  })

  return router
}
