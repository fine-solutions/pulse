import { createTable, dropTable, createStatus } from "../models/status.js";

export async function createStatusEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseStatuses(db) {
  const statuses = [
    {
      title: 'Все',
      color: 'black'
    },
    {
      title: 'Назначено',
      color: 'violet'
    },
    {
      title: 'В работе',
      color: 'yellow'
    },
    {
      title: 'Бэклог',
      color: 'black'
    },
    {
      title: 'Выполнено',
      color: 'green'
    },
    {
      title: 'Путешествия',
      color: 'violet'
    },
    {
      title: 'Работа',
      color: 'black'
    },
    {
      title: 'Обучение',
      color: 'green'
    }
]

  statuses.forEach(async (s) => await createStatus(db, s));
}