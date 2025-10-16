// models/Todo.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database'); // We get the connection from database.js

const Todo = sequelize.define('Todo', {
  text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = Todo;