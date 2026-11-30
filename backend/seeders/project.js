import { createTable, dropTable, createProject } from "../models/project.js";

export async function createProjectEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseProjects(db) {
  const projects = [{
      id: 1,
      title: 'Экспедиция в Патагонию',
      description: '',
      icon: '⛵️',
      status: 0
    },
    {
      id: 2,
      title: 'Приложение «Пульс»',
      description: '',
      icon: '🚧',
      status: 0
    },
    {
      id: 3,
      title: 'Обучение игре на гитаре',
      description: '',
      icon: '🎸',
      status: 0
    },
    {
      id: 4,
      title: 'Поездка в Костёнки',
      description: '',
      icon: '🦣',
      status: 0
    },
    {
      id: 5,
      title: 'Система развёртывания для приложения «Пульс»',
      description: '',
      icon: '🛠️',
      status: 0
    },
    {
      id: 6,
      title: 'Генеративные нейросети',
      description: '',
      icon: '🧠',
      status: 0
    }
  ];

  projects.forEach(async (p) => await createProject(db, p));
}