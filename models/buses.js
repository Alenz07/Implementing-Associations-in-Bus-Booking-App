const { Sequelize, Op, Model, DataTypes } = require('sequelize');
const sequelize = require("../utils/database");
const Bus = sequelize.define("buses", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    busNumber: {
      type: DataTypes.STRING,
    },
    totalSeats: {
      type: DataTypes.INTEGER,
    },
    availableSeats: {
      type: DataTypes.INTEGER,
    },
  });
module.exports = Bus