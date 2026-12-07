import { createTable, dropTable, createTask } from "../models/task.js";

export async function createTaskEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseTasks(db) {
  const tasks = [
    {
      title: 'Сбор данных по климату за год',
      description: 'Во время сбора фиксировать количество образцов в отдельном еженедельном отчёте',
      number: 4,
      expire: 1715904000,
      matrix: 2,
      complexity: 5,
      status: 0,
    },
    {
      title: 'Получить разрешение на сбор образцов эндемичных растений',
      description: '',
      number: 7,
      expire: 0,
      matrix: 4,
      complexity: 7,
      status: 0,
    },
    {
      title: 'Оплатить дорогу до Патагонии участникам экспедиции',
      description: '',
      number: 8,
      expire: 0,
      matrix: 1,
      complexity: 0,
      status: 0,
    },
    {
      title: 'Найти фотографа',
      description: 'Необходимо найти местного фотографа в идеале русскоговорящего, чтобы исключить недопонимание в подачи той или иной сцены',
      number: 12,
      expire: 1717372800,
      matrix: 3,
      complexity: 0,
      status: 0,
    },
    {
      title: 'Составить список эндемичных растений региона',
      description: 'Можно пользоваться местными библиотеками и гербариями',
      number: 6,
      expire: 0,
      matrix: 2,
      complexity: 0,
      status: 0,
    }
  ];

  tasks.forEach(async (t) => await createTask(db, t));
}