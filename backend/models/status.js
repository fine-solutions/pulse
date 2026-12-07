export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS statuses (
    id serial PRIMARY KEY,
    title varchar(20) NOT NULL,
    color varchar(20) NOT NULL,
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS statuses`;
}

export async function createStatus(db, statusInfo) {
  const targets = await db`
    INSERT INTO targets
      (title, color)
    values
      (${statusInfo.title}, ${statusInfo.color})
    returning title
  `;
  
  return targets;
}