export async function createTable(db) {
  return await db`
  CREATE TABLE IF NOT EXISTS members (
    id bigserial PRIMARY KEY,
    title varchar(120) NOT NULL,
    description varchar(360),
    image varchar(360),
    large varchar(360),
    status bigint
  )`;
}

export async function dropTable(db) {
  return await db`DROP TABLE IF EXISTS members`;
}

export async function createMember(db, memberInfo) {
  if (!Object.hasOwn(memberInfo, 'image')) {
    memberInfo['image'] = 'default-member.png';
  }
  if (!Object.hasOwn(memberInfo, 'large')) {
    memberInfo['large'] = 'default-member-large.png';
  }
  const members = await db`
    INSERT INTO members
      (title, description, image, large, status)
    values
      (${memberInfo.title}, ${memberInfo.description}, ${memberInfo.image}, ${memberInfo.large}, ${memberInfo.status})
    returning title, description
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
