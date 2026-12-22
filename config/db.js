const { Sequelize } = require('sequelize');
require('dotenv').config();


const sequelize = new Sequelize(
  process.env.NAME_DB,     
  process.env.USER_DB,     
  process.env.PASSWORD_DB, 
  {
    host: process.env.HOST_DB, 
    port: process.env.PORT_DB,
    dialect: 'postgres',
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
