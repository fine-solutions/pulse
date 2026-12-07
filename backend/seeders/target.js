import { createTable, dropTable, createTarget } from "../models/target.js";

export async function createTargetEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseTargets(db) {
  await createTarget(db, {
    title: 'Получить данные',
    description: '',
    icon: '🔬',
    status: 0,
  });
}