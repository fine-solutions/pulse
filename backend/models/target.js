export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS targets (
    id bigserial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    icon VARCHAR(4),
    status bigint
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS targets`;
}

export async function createTarget(db, targetInfo) {
  if (!Object.hasOwn(targetInfo, 'icon')) {
    targetInfo['icon'] = '🎯';
  }
  const targets = await db`
    INSERT INTO targets
      (title, description, icon, status)
    values
      (${targetInfo.title}, ${targetInfo.description}, ${targetInfo.icon}, ${targetInfo.status})
    returning title, description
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
