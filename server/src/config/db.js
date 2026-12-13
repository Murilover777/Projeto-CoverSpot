import sqlite3 from 'sqlite3';
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  dialect: 'sqlite', dialectModule: sqlite3,
  storage: process.env.VERCEL ? ':memory:' : './cover_spot.db',
  // Isso aq é só para ver pelo console se os dados está sendo salvos 
  logging: false,
});

export default sequelize;
