const { Sequelize, Op, Model, DataTypes } = require('sequelize');
const sequelize = require("../utils/database")
const booking = sequelize.define("bookings",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true   
    },

    busId:{
        type: DataTypes.INTEGER
    },
    seatNumber:{
        type:DataTypes.INTEGER
    }

})

module.exports = booking