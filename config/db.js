const { Sequelize } = require('sequelize');
const pg = require('pg');
require('dotenv').config();

const pg = require('pg'); // Wajib di-require eksplisit untuk Vercel

const sequelize = new Sequelize(
  process.env.NAME_DB,
  process.env.USER_DB,
  process.env.PASSWORD_DB,
  {
    host: process.env.HOST_DB,
    port: process.env.PORT_DB,
    dialect: 'postgres',
    dialectModule: pg, // Tambahkan baris ini!
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  }
);

sequelize.sync({alter:true})
module.exports =sequelize;
