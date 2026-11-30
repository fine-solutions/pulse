export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS tasks (
    id serial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    status int,
    number int,
    expire bigint,
    matrix int,
    complexity int
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS tasks`;
}

export async function createTask(db, userInfo) {
  if (!Object.hasOwn(userInfo, 'email') || !Object.hasOwn(userInfo, 'name')) {
    return;
  }
  if (!Object.hasOwn(userInfo, 'about')) {
    userInfo['about'] = '';
  }
  if (!Object.hasOwn(userInfo, 'complexity')) {
    userInfo['complexity'] = '';
  }
  const tasks = await db`
    INSERT INTO tasks
      (email, name, about, complexity)
    values
      (${userInfo.email}, ${userInfo.name}, ${userInfo.about}, ${userInfo.complexity})
    returning name, email
  `;
  
  return tasks;
}

export async function readTaskOverId(db, id) {
  const tasks = await db`
    SELECT * FROM tasks
    WHERE id = ${id}
    ORDER BY id
  `;
  
  return tasks;
}

export async function readTaskList(db, limit = 100, page = 1) {
  const tasks = await db`
    SELECT * FROM tasks
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${(page - 1) * limit}
  `;
  
  return tasks;
}

export async function updateTaskOverId(db, id, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const tasks = await db`
    UPDATE tasks SET
    ${set.join(', ')}
    WHERE id = ${id}
  `;
  
  return tasks;
}

export async function deleteTaskOverId(db, id) {
  return await db`
    DELETE FROM tasks
    WHERE id = ${id}
  `
}
