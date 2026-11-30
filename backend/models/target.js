export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS targets (
    id serial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    icon VARCHAR(1),
    status int
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS targets`;
}

export async function createTarget(db, userInfo) {
  if (!Object.hasOwn(userInfo, 'email') || !Object.hasOwn(userInfo, 'name')) {
    return;
  }
  if (!Object.hasOwn(userInfo, 'about')) {
    userInfo['about'] = '';
  }
  if (!Object.hasOwn(userInfo, 'complexity')) {
    userInfo['complexity'] = '';
  }
  const targets = await db`
    INSERT INTO targets
      (email, name, about, complexity)
    values
      (${userInfo.email}, ${userInfo.name}, ${userInfo.about}, ${userInfo.complexity})
    returning name, email
  `;
  
  return targets;
}

export async function readTargetOverId(db, id) {
  const targets = await db`
    SELECT * FROM targets
    WHERE id = ${id}
    ORDER BY id
  `;
  
  return targets;
}

export async function readTargetList(db, limit = 100, page = 1) {
  const targets = await db`
    SELECT * FROM targets
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${(page - 1) * limit}
  `;
  
  return targets;
}

export async function updateTargetOverId(db, id, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const targets = await db`
    UPDATE targets SET
    ${set.join(', ')}
    WHERE id = ${id}
  `;
  
  return targets;
}

export async function deleteTargetOverId(db, id) {
  return await db`
    DELETE FROM targets
    WHERE id = ${id}
  `
}
