export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS members (
    id serial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    image varchar(360),
    large varchar(360),
    status int
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS members`;
}

export async function createMember(db, userInfo) {
  if (!Object.hasOwn(userInfo, 'email') || !Object.hasOwn(userInfo, 'name')) {
    return;
  }
  if (!Object.hasOwn(userInfo, 'about')) {
    userInfo['about'] = '';
  }
  if (!Object.hasOwn(userInfo, 'complexity')) {
    userInfo['complexity'] = '';
  }
  const members = await db`
    INSERT INTO members
      (email, name, about, complexity)
    values
      (${userInfo.email}, ${userInfo.name}, ${userInfo.about}, ${userInfo.complexity})
    returning name, email
  `;
  
  return members;
}

export async function readMemberOverId(db, id) {
  const members = await db`
    SELECT * FROM members
    WHERE id = ${id}
    ORDER BY id
  `;
  
  return members;
}

export async function readMemberList(db, limit = 100, page = 1) {
  const members = await db`
    SELECT * FROM members
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${(page - 1) * limit}
  `;
  
  return members;
}

export async function updateMemberOverId(db, id, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const members = await db`
    UPDATE members SET
    ${set.join(', ')}
    WHERE id = ${id}
  `;
  
  return members;
}

export async function deleteMemberOverId(db, id) {
  return await db`
    DELETE FROM members
    WHERE id = ${id}
  `
}
