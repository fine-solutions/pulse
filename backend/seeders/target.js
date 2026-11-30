import { createTable, dropTable, createTarget } from "../models/target.js";

export async function createTargetEntity(db) {
  await dropTable(db)
  await createTable(db)
}

export async function createBaseTargets(db) {
  await createTarget(db, {
    id: 1,
    project: 0,
    title: 'Получить данные',
    icon: '🔬',
    status: 0,
  });
}