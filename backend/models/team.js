export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS teams (
    id bigserial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    image varchar(360),
    large varchar(360),
    status bigint
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS teams`;
}

export async function createTeam(db, teamInfo) {
  if (!Object.hasOwn(teamInfo, 'image')) {
    teamInfo['image'] = 'default-team.png';
  }
  if (!Object.hasOwn(teamInfo, 'large')) {
    teamInfo['large'] = 'default-team-large.png';
  }
  const teams = await db`
    INSERT INTO teams
      (title, description, image, large, status)
    values
      (${teamInfo.title}, ${teamInfo.description}, ${teamInfo.image}, ${teamInfo.large}, ${teamInfo.status})
    returning title, description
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
