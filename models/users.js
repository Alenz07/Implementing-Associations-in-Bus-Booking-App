const { Sequelize, Op, Model, DataTypes } = require('sequelize');
const sequelize = require("../utils/database");

const user =sequelize.define("users",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true   
    },
    name:{
        type: DataTypes.STRING
    },
    email:{
        type: DataTypes.STRING,
        unique: true
    }
})

module.exports = user