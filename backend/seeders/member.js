import { createTable, dropTable, createMember } from "../models/member.js";

export async function createMemberEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseMembers(db) {
  await createMember(db, {
    id: 1,
    title: 'Весь Самделов',
    description: 'Никому не делегирует то, что может сделать сам, то есть ничего!',
    image: '/images/default-member.png',
    large: '/images/default-member-large.png',
    status: 0,
  });
}