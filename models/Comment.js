const { DataTypes } = require("sequelize")
const sequelize = require("../configs/database")

const Comment = sequelize.define("Comment", {
  text: {
    type: DataTypes.STRING,
  },
  userId: {
    type: DataTypes.INTEGER,
  },
  cardId: {
    type: DataTypes.INTEGER,
  },
})

module.exports = Comment