import { createTable, dropTable, createTask } from "../models/task.js";

export async function createTaskEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseTasks(db) {
  const tasks = [
    {
      id: 1,
      title: 'Сбор данных по климату за год',
      description: 'Во время сбора фиксировать количество образцов в отдельном еженедельном отчёте',
      number: 4,
      expire: 1715904000,
      uiMatrix: 2,
      complexity: 5,
      status: 0,
    },
    {
      id: 2,
      title: 'Получить разрешение на сбор образцов эндемичных растений',
      description: '',
      number: 7,
      expire: null,
      uiMatrix: 4,
      complexity: 7,
      status: 0,
    },
    {
      id: 3,
      title: 'Оплатить дорогу до Патагонии участникам экспедиции',
      description: '',
      number: 8,
      expire: null,
      uiMatrix: 1,
      complexity: null,
      status: 0,
    },
    {
      id: 4,
      title: 'Найти фотографа',
      description: 'Необходимо найти местного фотографа в идеале русскоговорящего, чтобы исключить недопонимание в подачи той или иной сцены',
      number: 12,
      expire: 1717372800,
      uiMatrix: 3,
      complexity: null,
      status: 0,
    },
    {
      id: 5,
      title: 'Составить список эндемичных растений региона',
      description: 'Можно пользоваться местными библиотеками и гербариями',
      number: 6,
      expire: null,
      uiMatrix: 2,
      complexity: null,
      status: 0,
    }
  ];

  tasks.forEach(async (t) => await createTask(db, t));
}