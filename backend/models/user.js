export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS users (
    id bigserial PRIMARY KEY,
    email varchar(40) NOT NULL UNIQUE,
    name varchar(120) NOT NULL,
    about varchar(360),
    complexity VARCHAR(12)
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS users`;
}

export async function createUser(db, userInfo) {
  if (!Object.hasOwn(userInfo, 'email') || !Object.hasOwn(userInfo, 'name')) {
    return;
  }
  if (!Object.hasOwn(userInfo, 'about')) {
    userInfo['about'] = '';
  }
  if (!Object.hasOwn(userInfo, 'complexity')) {
    userInfo['complexity'] = '';
  }
  const users = await db`
    INSERT INTO users
      (email, name, about, complexity)
    values
      (${userInfo.email}, ${userInfo.name}, ${userInfo.about}, ${userInfo.complexity})
    returning name, email
  `;
  
  return users;
}

export async function readUserOverId(db, id) {
  const users = await db`
    SELECT * FROM users
    WHERE id = ${id}
    ORDER BY id
  `;
  
  return users;
}

export async function readUserOverEmail(db, email) {
  const users = await db`
    SELECT * FROM users
    WHERE email = '${email}'
    ORDER BY email
  `;
  
  return users;
}

export async function readUserList(db, limit = 100, page = 1) {
  const users = await db`
    SELECT * FROM users
    ORDER BY id
    LIMIT ${limit}
    OFFSET ${(page - 1) * limit}
  `;
  
  return users;
}

export async function updateUserOverId(db, id, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const users = await db`
    UPDATE users SET
    ${set.join(', ')}
    WHERE id = ${id}
  `;
  
  return users;
}

export async function updateUserOverEmail(db, email, newValues) {
  const valuesKeys = Object.keys(newValues);
  const set = []
  valuesKeys.forEach((key) => set.push(`${key} = '${newValues[key]}'`))
  const users = await db`
    UPDATE users SET
    ${set.join(', ')}
    WHERE email = '${email}'
  `;
  
  return users;
}

export async function deleteUserOverId(db, id) {
  return await db`
    DELETE FROM users
    WHERE id = ${id}
  `
}

export async function deleteUserOverEmail(db, email) {
  return await db`
    DELETE FROM users
    WHERE email = '${email}'
  `
}
