const { DataTypes } = require("sequelize");
const sequelize = require("../configs/database");
const Card = sequelize.define("Card", {

  name: {
    type: DataTypes.STRING,
  },

  price: {
    type: DataTypes.INTEGER,
  },

  img: {
    type: DataTypes.STRING,
  },

  userId: {
    type: DataTypes.INTEGER,
  },

});

module.exports = Card;