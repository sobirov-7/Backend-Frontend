const { DataTypes } = require("sequelize")
const sequelize = require("../configs/database")

const CartItem = sequelize.define("CartItem", {
  userId: {
    type: DataTypes.INTEGER,
  },
  cardId: {
    type: DataTypes.INTEGER,
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
})

module.exports = CartItem