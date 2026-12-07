import { createTable, dropTable, createStatus } from "../models/status.js";

export async function createStatusEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseStatuses(db) {
  await createStatus(db, {
    title: 'Все',
    color: 'black'
  })
  await createStatus(db, {
    title: 'Назначено',
    color: 'violet'
  })
  await createStatus(db, {
    title: 'В работе',
    color: 'yellow'
  })
  await createStatus(db, {
    title: 'Бэклог',
    color: 'black'
  })
  await createStatus(db, {
    title: 'Выполнено',
    color: 'green'
  })
  await createStatus(db, {
    title: 'Путешествия',
    color: 'violet'
  })
  await createStatus(db, {
    title: 'Работа',
    color: 'black'
  })
  await createStatus(db, {
    title: 'Обучение',
    color: 'green'
  })
}