import { createTable, dropTable, createUser } from "../models/user.js";

export async function createUserEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseUsers(db) {
  await createUser(db, {
    email: 'igsekor@gmail.com',
    name: 'Весь Самделов',
    about: 'Никому не делегирует то, что может сделать сам, то есть ничего!',
    complexity: '🦜',
  })
}