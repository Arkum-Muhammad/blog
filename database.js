const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('postgres', 'postgres', 'postgres', {
  host: 'localhost',
  dialect: 'postgres'
});

const Person = sequelize.define('Person', {
  name: { type: DataTypes.STRING }
});

module.exports = { sequelize, Person };
