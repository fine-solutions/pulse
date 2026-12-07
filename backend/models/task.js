export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS tasks (
    id bigserial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    status bigint,
    number integer,
    expire bigint,
    matrix integer,
    complexity integer
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS tasks`;
}

export async function createTask(db, taskInfo) {
  const tasks = await db`
    INSERT INTO tasks
      (title, description, status, number, expire, matrix, complexity)
    values
      (${taskInfo.title}, ${taskInfo.description}, ${taskInfo.status}, ${taskInfo.number}, ${taskInfo.expire}, ${taskInfo.matrix}, ${taskInfo.complexity})
    returning title, description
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
