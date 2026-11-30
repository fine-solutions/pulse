import { createTable, dropTable, createTeam } from "../models/team.js";

export async function createTeamEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseTeams(db) {
  const teams = [
    {
      id: 0,
      title: 'Весь Самделов',
      description: '',
      image: '/images/default-member.png',
      large: '/images/default-member-large.png',
      status: 0,
    },
    {
      id: 1,
      title: 'Исследователи',
      description: '',
      image: '/images/default-team.png',
      large: '/images/default-team-large.png',
      status: 0,
    },
    {
      id: 2,
      title: 'Администраторы',
      description: '',
      image: '/images/default-team.png',
      large: '/images/default-team-large.png',
      status: 0,
    },
    {
      id: 3,
      title: 'Гиды',
      description: '',
      image: '/images/default-team.png',
      large: '/images/default-team-large.png',
      status: 0,
    },
    {
      id: 4,
      title: 'Разработчики',
      description: '',
      image: '/images/default-team.png',
      large: '/images/default-team-large.png',
      status: 0,
    },
    {
      id: 5,
      title: 'Дизайнеры',
      description: '',
      image: '/images/default-team.png',
      large: '/images/default-team-large.png',
      status: 0,
    },
    {
      id: 6,
      title: 'Тестировщики',
      description: '',
      image: '/images/default-team.png',
      large: '/images/default-team-large.png',
      status: 0,
    }
  ];

  teams.forEach(async (t) => await createTeam(db, t));
}