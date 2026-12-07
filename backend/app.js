import 'dotenv/config';
import express from 'express';
import postgres from 'postgres';

import { getMemberRouter } from './routes/member.js';
import { getProjectRouter } from './routes/project.js';
import { getTargetRouter } from './routes/target.js';
import { getTaskRouter } from './routes/task.js';
import { getTeamRouter } from './routes/team.js';
import { getUserRouter } from './routes/user.js';
import authRouter from './routes/auth.js';
import { createStatusEntity, createBaseStatuses } from './seeders/status.js';
import { createUserEntity, createBaseUsers } from './seeders/user.js';
import { createMemberEntity, createBaseMembers } from './seeders/member.js';
import { createProjectEntity, createBaseProjects } from './seeders/project.js';
import { createTargetEntity, createBaseTargets } from './seeders/target.js';
import { createTaskEntity, createBaseTasks } from './seeders/task.js';
import { createTeamEntity, createBaseTeams } from './seeders/team.js';

const app = express();
const port = process.env.PORT;
const host = process.env.HOST;
const version = process.env.VERSION;

const dbUser = process.env.DB_USER;
const dbPass = process.env.DB_PASS;
const dbHost = process.env.DB_HOST;
const dbPort = process.env.DB_PORT;
const dbName = process.env.DB_NAME;

const connectionSettings = `postgres://${dbUser}:${dbPass}@${dbHost}:${dbPort}/${dbName}`
const db = postgres(connectionSettings);

if (process.env.MODE === 'DEBUG') {
  await createStatusEntity(db);
  await createBaseStatuses(db);

  await createMemberEntity(db);
  await createBaseMembers(db);
  
  await createProjectEntity(db);
  await createBaseProjects(db);
  
  await createTargetEntity(db);
  await createBaseTargets(db);
  
  await createTaskEntity(db);
  await createBaseTasks(db);
  
  await createTeamEntity(db);
  await createBaseTeams(db);
  
  await createUserEntity(db);
  await createBaseUsers(db);
}

app.use(express.json());

app.use(`/api/v${version}/member`, await getMemberRouter(db));
app.use(`/api/v${version}/project`, await getProjectRouter(db));
app.use(`/api/v${version}/target`, await getTargetRouter(db));
app.use(`/api/v${version}/task`, await getTaskRouter(db));
app.use(`/api/v${version}/team`, await getTeamRouter(db));
app.use(`/api/v${version}/user`, await getUserRouter(db));
app.use(`/api/v${version}/auth`, authRouter);

app.listen(port, host, (error) => {
  if (error) {
    console.error(`Сервер не был запущен из-за ошибки: ${error}`);
  }
  console.log(`Сервер запущен и доступен по адресу ${host}:${port}`);
})
