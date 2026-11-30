export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS teams (
    id serial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    image varchar(360),
    large varchar(360),
    status int
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS teams`;
}

export async function createTeam(db, userInfo) {
  if (!Object.hasOwn(userInfo, 'email') || !Object.hasOwn(userInfo, 'name')) {
    return;
  }
  if (!Object.hasOwn(userInfo, 'about')) {
    userInfo['about'] = '';
  }
  if (!Object.hasOwn(userInfo, 'complexity')) {
    userInfo['complexity'] = '';
  }
  const teams = await db`
    INSERT INTO teams
      (email, name, about, complexity)
    values
      (${userInfo.email}, ${userInfo.name}, ${userInfo.about}, ${userInfo.complexity})
    returning name, email
  `;
  
  return teams;
}

export async function readTeamOverId(db, id) {
  const teams = await db`
    SELECT * FROM teams
    WHERE id = ${id}
    ORDER BY id
  `;
  
  return teams;
}

export async function readTeamList(db, limit = 100, page = 1) {
  const teams = await db`
    SELECT * FROM teams
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${(page - 1) * limit}
  `;
  
  return teams;
}

export async function updateTeamOverId(db, id, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const teams = await db`
    UPDATE teams SET
    ${set.join(', ')}
    WHERE id = ${id}
  `;
  
  return teams;
}

export async function deleteTeamOverId(db, id) {
  return await db`
    DELETE FROM teams
    WHERE id = ${id}
  `
}
