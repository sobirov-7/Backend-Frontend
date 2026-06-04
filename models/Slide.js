const { DataTypes } = require("sequelize")
const sequelize = require("../configs/database")

const Slide = sequelize.define("Slide", {
  title: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.STRING,
  },
  img: {
    type: DataTypes.STRING,
  },
})

module.exports = Slide