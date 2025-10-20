const { Sequelize } = require('sequelize');

// Configuración de la conexión a la base de datos
const sequelize = new Sequelize('test', 'test', 'test', {
  host: 'localhost',
  dialect: 'mariadb',
  port: 3306,
  logging: false,
});

module.exports = sequelize;