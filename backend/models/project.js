export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS projects (
    id serial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    icon VARCHAR(1),
    status int
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS projects`;
}

export async function createProject(db, userInfo) {
  if (!Object.hasOwn(userInfo, 'email') || !Object.hasOwn(userInfo, 'name')) {
    return;
  }
  if (!Object.hasOwn(userInfo, 'about')) {
    userInfo['about'] = '';
  }
  if (!Object.hasOwn(userInfo, 'complexity')) {
    userInfo['complexity'] = '';
  }
  const projects = await db`
    INSERT INTO projects
      (email, name, about, complexity)
    values
      (${userInfo.email}, ${userInfo.name}, ${userInfo.about}, ${userInfo.complexity})
    returning name, email
  `;
  
  return projects;
}

export async function readProjectOverId(db, id) {
  const projects = await db`
    SELECT * FROM projects
    WHERE id = ${id}
    ORDER BY id
  `;
  
  return projects;
}

export async function readProjectList(db, limit = 100, page = 1) {
  const projects = await db`
    SELECT * FROM projects
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${(page - 1) * limit}
  `;
  
  return projects;
}

export async function updateProjectOverId(db, id, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const projects = await db`
    UPDATE projects SET
    ${set.join(', ')}
    WHERE id = ${id}
  `;
  
  return projects;
}

export async function deleteProjectOverId(db, id) {
  return await db`
    DELETE FROM projects
    WHERE id = ${id}
  `
}
